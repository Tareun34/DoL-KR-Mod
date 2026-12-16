#!/usr/bin/env bash
# DoL-KR-Mod: 변형을 dist/ 에 빌드한다.
# 사용: ./build.sh                 기본 변형 하나 -> dist/DoL-KR.html
#       ./build.sh base            지정한 변형 하나 -> dist/DoL-KR.html
#       ./build.sh all             모든 변형 -> dist/DoL-KR <버전> <변형>.html (배포본 묶을 때)
#       ./build.sh base remote     지정한 여러 변형 -> 위와 같은 이름
# 하나만 빌드하면 결과 파일 이름이 늘 DoL-KR.html 이다(개조를 더하거나 버전이 올라도 주소가 안 바뀌게).
# 여럿을 한꺼번에 빌드할 때만 이름에 버전과 변형이 들어간다. 버전은 version 파일, FORCE_VERSION 으로 덮어쓰기.
# 변형은 features/variants.json 에 있다(접미사, 스토리 포맷, 넣을 개조 목록).
# game/ 은 번역만 담고, 개조는 features/<이름>/ 에 있다(tools/features.py 참고).
# 개조에 패치가 있으면 game/ 사본에 적용한 뒤 그 사본으로 빌드한다.
# 변형은 dist/.build/ 에 먼저 만들고, 전부 성공했을 때만 dist/ 로 한꺼번에 옮긴다.
# 하나라도 실패하면 dist/ 는 손대지 않고 종료 코드 1.
# 테스트용 환경 변수: BUILD_GAME_DIR (기본 game/), BUILD_BREAK=<변형 접미사> (그 변형을 일부러 실패시킴),
#                    BUILD_FORCE_STAGE=1 (패치가 없어도 사본을 만들어 빌드)
set -euo pipefail
cd "$(dirname "$0")"

VER="${FORCE_VERSION:-$(tr -d '[:space:]' < version)}"
GAME_DIR="${BUILD_GAME_DIR:-game/}"
STAGE="dist/.build"
ROOT="$PWD"
export TWEEGO_PATH="$ROOT/devTools/tweego/storyFormats"

pick_tweego() {
	if command -v tweego >/dev/null 2>&1; then echo tweego; return; fi
	case "$(uname -m)" in
		x86_64 | amd64)
			if [ "$(uname -s)" = "Darwin" ]; then echo ./devTools/tweego/tweego_osx64
			elif [ "${OSTYPE:-}" = "msys" ]; then echo ./devTools/tweego/tweego_win64.exe
			else echo ./devTools/tweego/tweego_linux64; fi ;;
		x86 | i[3-6]86)
			if [ "$(uname -s)" = "Darwin" ]; then echo ./devTools/tweego/tweego_osx86
			elif [ "${OSTYPE:-}" = "msys" ]; then echo ./devTools/tweego/tweego_win86.exe
			else echo ./devTools/tweego/tweego_linux86; fi ;;
		arm64 | aarch64)
			if [ "$(uname -s)" = "Darwin" ]; then echo ./devTools/tweego/tweego_m1
			else echo "tweego: no bundled binary for $(uname -m) $(uname -s); install tweego on PATH" >&2; exit 2; fi ;;
		*) echo "tweego: no bundled binary for $(uname -m); install tweego on PATH" >&2; exit 2 ;;
	esac
}
TWEEGO="$(pick_tweego)"
case "$TWEEGO" in ./*) TWEEGO="$ROOT/${TWEEGO#./}" ;; esac

if ! python3 tools/make_remote_format.py --check >/dev/null; then
	echo "sugarcube-2-remote가 오래됨: python3 tools/make_remote_format.py 실행" >&2
	exit 1
fi

rm -rf "$STAGE"
mkdir -p "$STAGE"
cleanup() { rm -rf "$STAGE"; }
trap cleanup EXIT

# 변형 이름 하나를 빌드한다. 접미사·포맷·개조 목록은 features/variants.json 에서 읽는다.
build_variant() {
	local variant="$1" spec suffix format feats
	spec="$(python3 tools/features.py variant "$variant")" || exit 2
	# 개조가 없으면 셋째 줄이 비어 $(...) 가 잘라내므로, 마지막 read 는 실패해도 넘어간다.
	{ IFS= read -r suffix; IFS= read -r format; IFS= read -r feats || true; } <<<"$spec"
	local name="DoL-KR.html"
	if [ "$MANY" = 1 ]; then name="DoL-KR ${VER}${suffix:+ $suffix}.html"; fi
	if [ "${BUILD_BREAK:-}" = "${suffix:-base}" ]; then format="nope"; fi
	# plan 첫 줄: tweego 를 돌릴 디렉터리(. 이면 저장소), 나머지 줄: 소스 경로
	local plan workdir
	local -a lines sources
	# shellcheck disable=SC2086
	plan="$(python3 tools/features.py plan --stage "$ROOT/$STAGE/src-$variant" --game "$GAME_DIR" $feats)" || {
		echo "build failed: ${suffix:-원본} (개조 적용)" >&2
		exit 1
	}
	mapfile -t lines <<<"$plan"
	workdir="${lines[0]}"
	sources=("${lines[@]:1}")
	echo "building: $name  (sources: ${sources[*]}; format: $format${feats:+; features: $feats})"
	if ! (cd "$workdir" && "$TWEEGO" -f "$format" -o "$ROOT/$STAGE/$name" --head "$ROOT/devTools/head.html" --module "$ROOT/modules" "${sources[@]}"); then
		echo "build failed: ${suffix:-원본}" >&2
		exit 1
	fi
}

VARIANTS=("$@")
if [ "${#VARIANTS[@]}" -eq 0 ]; then VARIANTS=("$(python3 tools/features.py default-variant)"); fi
if [ "${VARIANTS[0]}" = "all" ]; then read -r -a VARIANTS <<<"$(python3 tools/features.py variants)"; fi
MANY=0
if [ "${#VARIANTS[@]}" -gt 1 ]; then MANY=1; fi
for v in "${VARIANTS[@]}"; do build_variant "$v"; done

# 전부 성공: 한꺼번에 교체
for f in "$STAGE"/*.html; do mv -f "$f" "dist/$(basename "$f")"; done

echo "done:"
ls -la dist/
