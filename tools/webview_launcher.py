#!/usr/bin/env python3
"""DoL-KR 저장 서버 페이지를 주소창·탭 없는 전용 창으로 여는 런처.

준비: pip install pywebview   (Windows는 WebView2, Linux는 webkit2gtk 필요)
실행: python webview_launcher.py [URL] [--debug]
  URL 생략 시 http://localhost:8080/
  --debug 를 주면 우클릭 → 검사(개발자 도구)가 켜진다.

주의: pywebview 기본값은 사생활 모드라 창을 닫으면 localStorage(업적·설정)가 사라진다.
      아래처럼 private_mode=False 로 띄워야 브라우저처럼 유지된다.
"""
import sys

try:
    import webview
except ImportError:
    sys.exit("pywebview 가 없습니다: pip install pywebview")

args = [a for a in sys.argv[1:] if not a.startswith("--")]
url = args[0] if args else "http://localhost:8080/"
debug = "--debug" in sys.argv

webview.create_window("DoL-KR", url, width=1280, height=900, text_select=False)
webview.start(private_mode=False, debug=debug)
