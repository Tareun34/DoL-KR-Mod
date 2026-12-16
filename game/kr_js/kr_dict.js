/* twine-user-script: kr dict.js */

/*
 * 한글판 번역 데이터 모음.
 * - window.KR.dict: 화면번역 사전(주로 의상). 영어 키 → 한글이며, kr_display_postrender.js가 화면에 찍힌 영어 단어를 이 사전으로 치환한다.
 *   가볍게 유지하는 것이 원칙이라, 한두 곳에서만 쓰는 번역은 여기에 넣지 않고 출력부 위젯/임시변수에 둔다.
 * - 그 아래의 window.KR.getXxxKr 함수와 *Dict(personNameDict, wardrobeNameDict, tentacleDescDict, pronounDict 등):
 *   출력 시점에만 영어 값을 한글로 바꾸는 조회 함수와 별도 사전. 세이브/로직에는 영어 원본 값을 그대로 두고, 화면에 찍는 자리에서만 거친다.
 * - 한글판에서 새로 만든 위젯/함수/임시변수에는 추적하기 쉽도록 이름 끝에 Kr(또는 KR)을 붙여 두었다. 엄격한 규칙은 아니다.
 */

window.KR = window.KR || {};
window.KR.dict = {
    /* 0.5.13.8 병합 후 추가: 번역 커밋이 못 건드린 변수 값(값 목록·가게 키·광산 물품·의상 패턴명 등) */
    "small gem": "작은 보석",
    "medium gem": "중간 보석",
    "large gem": "큰 보석",
    "small crystal": "작은 수정",
    "medium crystal": "중간 수정",
    "large crystal": "큰 수정",
    "male": "수컷",
    "female": "암컷",
    "lantern": "랜턴",
    "rusty pickaxe": "녹슨 곡괭이",
    "shovel handle": "삽자루",
    "purple diamond": "보라색 다이아몬드",
    "owl plushie": "올빼미 인형",
    "orphanage": "고아원",
    "cafe": "카페",
    "mansion": "저택",
    "office": "사무실",
    "photo studio": "사진관",
    "clothing": "의상",
    "adult": "성인용품",
    "antique": "골동품",
    "bait": "미끼",
    "earth": "흙",
    "water": "물",
    "left": "왼쪽",
    "right": "오른쪽",
    "center": "가운데",
    "boys": "남학생",
    "girls": "여학생",
    "mare": "암말",
    "stallion": "수말",
    "gem": "보석",
    "crystal": "수정",
    "weapons": "무기",
    "prints": "무늬",
    "position": "위치",
    "variants": "변형",
    "species": "종",
    "shapes": "모양",
    "materials": "재질",
    "lengths": "길이",
    "flowers": "꽃",
    "detail": "세부",
    "designs": "디자인",
    "decorations": "장식",
    "charms": "참",
    "There's a range of colours to choose from": "다양한 색상 중에서 고를 수 있습니다",
    "whisky": "위스키",
    "wine": "와인",
    "beer": "맥주",

  /* 의상 */
  "alice band": "머리띠",
  "animal slippers": "동물 슬리퍼",
  "ankle cuffs": "발목 수갑",
  "ankle socks": "발목 양말",
  "ankle strap sandals": "발목 끈 샌들",
  "ankle strap sneakers": "발목 끈 스니커즈",
  "ankle trainers": "발목 운동화",
  "ao dai": "아오자이",
  "ao dai trousers": "아오자이 바지",
  "apple hairpin": "사과 머리핀",
  "argyle sweater vest": "아가일 스웨터 조끼",
  "arm sleeves": "팔 토시",
  "arm warmers": "암워머",
  "assless chaps": "엉덩이가 트인 가죽 바지",
  "asymmetrical garter stockings": "비대칭 가터 스타킹",
  "asymmetrical loose socks": "비대칭 루즈삭스",
  "asymmetrical striped garters": "비대칭 줄무늬 가터",
  "aviators": "보잉 선글라스",
  "avowed nun's habit": "서원 수녀복",
  "avowed nun's habit skirt": "서원 수녀복 치마",
  "avowed nun's veil": "서원 수녀 베일",
  "babydoll": "베이비돌",
  "babydoll lingerie": "베이비돌 란제리",
  "babydoll top": "베이비돌 탑",
  "backpack": "배낭",
  "backwards cap": "거꾸로 쓴 야구모자",
  "badge hat": "배지 모자",
  "baggy pleated joggers": "배기 주름 조거 팬츠",
  "baggy shorts": "배기 반바지",
  "ball and chain": "족쇄",
  "ballet pumps": "발레 펌프스",
  "ballet shoes": "발레 슈즈",
  "ballgown": "무도회 드레스",
  "ballgown skirt": "무도회 드레스 치마",
  "ballgown top": "무도회 드레스 상의",
  "balloon": "풍선",
  "bamboo muzzle": "대나무 입마개",
  "band t-shirt": "밴드 티셔츠",
  "bandana hat": "반다나 모자",
  "bandanna": "반다나",
  "barber chair": "이발소 의자",
  "baseball cap": "야구 모자",
  "baseball shirt": "야구 셔츠",
  "baseball shorts": "야구 반바지",
  "basketball sneakers": "농구화",
  "bat beanie": "박쥐 비니",
  "bathrobe": "목욕 가운",
  "bathrobe bottom": "목욕 가운 하의",
  "beanie": "비니",
  "bear hood": "곰 모자",
  "bear sou'wester": "곰 방수모",
  "beatnik hat": "비트닉 모자",
  "beatnik shirt": "비트닉 셔츠",
  "bedsheet": "침대 시트",
  "bedsheet skirt": "침대 시트 하의",
  "bell flower dress": "초롱꽃 드레스",
  "belly dancer's bottoms": "벨리댄서 하의",
  "belly dancer's shoes": "벨리댄서 신발",
  "belly dancer's top": "벨리댄서 상의",
  "belly dancer's veil": "벨리댄서 베일",
  "belted boots": "벨트 부츠",
  "belted gloves": "벨트 장갑",
  "belted shorts": "벨트 반바지",
  "belted thighhighs": "가터벨트 스타킹",
  "belted tunic": "벨트 튜닉",
  "belted tunic skirt": "벨트 튜닉 치마",
  "belted vest": "벨트 조끼",
  "big bow": "큰 리본",
  "big bow skirt": "큰 리본 치마",
  "bikini bottoms": "비키니 하의",
  "bikini top": "비키니 상의",
  "bit gag": "말 재갈",
  "black robe top": "검은 로브 상의",
  "black robes": "검은 로브 하의",
  "black trousers": "검은색 바지",
  "blazer": "블레이저",
  "blindfold": "안대",
  "bloomers": "브루마",
  "blossoming growths": "꽃피는 식물 상의",
  "blouse": "블라우스",
  "board shorts": "보드 쇼츠",
  "boiler suit": "보일러 수트",
  "boiler suit trousers": "보일러 수트 바지",
  "bolo tie": "볼로 타이",
  "booty jorts": "핫팬츠",
  "bow": "리본",
  "bow brooch": "리본 브로치",
  "bow snow boots": "리본 스노우 부츠",
  "bowler hat": "중절모",
  "bowtie": "나비넥타이",
  "boxers": "사각 트렁크",
  "boxer shorts": "사각 트렁크",
  "boxer briefs": "드로즈",
  "g-string": "지스트링",
  "boxy t-shirt": "박시 티셔츠",
  "boy's gym socks": "남학생 체육복 양말",
  "boyshorts": "사각팬티",
  "bra": "브래지어",
  "breeches": "승마바지",
  "briefs": "삼각팬티",
  "broomstick": "빗자루",
  "bun covers": "만두머리 커버",
  "bunny collar": "바니걸 초커",
  "bunny earmuffs": "토끼 귀마개",
  "bunny ears": "토끼 머리띠",
  "bunny hairpin": "토끼 머리핀",
  "bunny headband": "토끼 머리띠",
  "bunny leotard": "바니걸 레오타드",
  "bunny leotard bottom": "바니걸 레오타드 하의",
  "bunny sou'wester": "토끼 방수모",
  "bunny-tie bikini top": "바니 매듭 비키니 상의",
  "business suit top": "비즈니스 정장 상의",
  "business trousers": "비즈니스 정장 바지",
  "butterfly bow": "나비 리본",
  "butterfly dress": "나비 드레스",
  "butterfly dress skirt": "나비 드레스 치마",
  "Butterfly eyepatch": "나비 안대",
  "butterfly hairpin": "나비 머리핀",
  "butterfly heels": "나비 힐",
  "button-down": "버튼다운 셔츠",
  "cable knit cardigan": "케이블 니트 가디건",
  "cable knit turtleneck": "케이블 니트 터틀넥",
  "cake hat": "케이크 모자",
  "camisole": "캐미솔",
  "camo bottoms": "위장용 바지",
  "camo cargo shorts": "위장 카고 반바지",
  "camo jacket": "위장용 재킷",
  "camo shirt": "위장 크롭 셔츠",
  "candy cane": "지팡이 사탕",
  "cane": "지팡이",
  "canvas loafers": "캔버스 로퍼",
  "cap": "모자",
  "cardigan sailor uniform": "가디건 세일러 교복",
  "cargo pants": "카고 팬츠",
  "cargo trousers": "카고 바지",
  "cashmere scarf": "캐시미어 스카프",
  "cat bell collar": "고양이 방울 목줄",
  "cat eye shades": "캣아이 선글라스",
  "cat hat": "고양이 모자",
  "cat hoodie": "고양이 후드티",
  "cat hoodie hood": "고양이 후드티 모자",
  "catgirl bra": "고양이 브래지어",
  "catgirl panties": "고양이 팬티",
  "catsuit": "캣슈트",
  "catsuit bottoms": "캣슈트 하의",
  "chain boots": "사슬 부츠",
  "chain leggings": "사슬 레깅스",
  "chain tunic": "사슬 튜닉",
  "chain tunic skirt": "사슬 튜닉 치마",
  "chain-belt skirt": "체인 벨트 치마",
  "chapette breeches": "여성용 승마바지",
  "chastity belt": "정조대",
  "chastity cage": "정조대 케이지",
  "chastity parasite": "기생형 정조대",
  "checkered lace skirt": "체크무늬 레이스 치마",
  "checkered shirt": "체크 무늬 셔츠",
  "checkered skirt": "체크무늬 치마",
  "cheerleader gloves": "치어리더 장갑",
  "cheerleading skirt": "치어리더 치마",
  "cheerleading top": "치어리더 상의",
  "chef hat": "요리사 모자",
  "chef jacket": "요리사 재킷",
  "cheongsam": "치파오",
  "cheongsam skirt": "치파오 치마",
  "chest binder": "압박 브래지어",
  "chest wrap": "가슴 압박 붕대",
  "chinos": "면바지",
  "christmas boots": "크리스마스 부츠",
  "christmas bottoms": "크리스마스 하의",
  "christmas dress": "크리스마스 드레스",
  "christmas hat": "산타 모자",
  "christmas leg warmers": "크리스마스 레그워머",
  "christmas shirt": "크리스마스 셔츠",
  "christmas skirt": "크리스마스 치마",
  "christmas top": "크리스마스 상의",
  "christmas trousers": "크리스마스 바지",
  "circle bag": "서클백",
  "classic bikini bottoms": "클래식 비키니 하의",
  "classic bikini top": "클래식 비키니 상의",
  "classic blouse": "클래식 블라우스",
  "classic briefs": "클래식 삼각팬티",
  "classic gothic gown": "클래식 고딕 가운",
  "classic gothic skirt": "클래식 고딕 치마",
  "classic lace choker": "클래식 레이스 초커",
  "classic lace panties": "클래식 레이스 팬티",
  "classic lolita headband": "클래식 롤리타 헤어밴드",
  "classic lolita skirt": "클래식 롤리타 치마",
  "classic open shoulder lolita dress": "클래식 오프숄더 롤리타 드레스",
  "classic plain panties": "클래식 무지 팬티",
  "classic school shorts": "클래식 교복 반바지",
  "classic school skirt": "클래식 교복 치마",
  "classic school swimsuit": "클래식 학교 수영복",
  "classic school swimsuit bottom": "클래식 학교 수영복 하의",
  "classic serafuku": "클래식 세일러복",
  "classic sundress": "클래식 여름 원피스",
  "classic sundress skirt": "클래식 여름 원피스 치마",
  "classy vampire jacket": "고급스러운 뱀파이어 재킷",
  "clear umbrella": "투명 우산",
  "clock purse": "시계 핸드백",
  "clogs": "클로그",
  "cloth choker": "천 초커",
  "cloth gag": "천 재갈",
  "cloud purse": "구름 핸드백",
  "coat": "코트",
  "cocoon": "고치",
  "cocoon bottom": "고치 하의",
  "collar": "목줄",
  "collar with leash": "리드줄 달린 목줄",
  "collared shirt": "깃 달린 셔츠",
  "colour block crop top": "컬러 블록 크롭탑",
  "combat boots": "군화",
  "confessor's habit": "고해사제 수도복",
  "confessor's habit skirt": "고해사제 수도복 치마",
  "confessor's robe": "고해사제 로브",
  "confessor's robe skirt": "고해사제 로브 치마",
  "conical hat": "삿갓",
  "cool shades": "멋진 선글라스",
  "cordovan loafers": "코르도반 로퍼",
  "corset": "코르셋",
  "court heels": "펌프스 힐",
  "coverall bottoms": "작업복 하의",
  "coverall top": "작업복 상의",
  "cow bell": "워낭",
  "cow bra": "젖소 무늬 브래지어",
  "cow onesie": "젖소 잠옷",
  "cow onesie bottoms": "젖소 잠옷 하의",
  "cow onesie hood": "젖소 잠옷 모자",
  "cow panties": "젖소 무늬 팬티",
  "cow print chaps": "젖소 무늬 챕스",
  "cow sleeves": "젖소 토시",
  "cow socks": "젖소 무늬 양말",
  "cowboy boots": "카우보이 부츠",
  "cowboy chaps": "카우보이 챕스",
  "cowboy hat": "카우보이 모자",
  "cream": "크림",
  "crop top": "크롭탑",
  "cropped dress skirt": "크롭 드레스 치마",
  "cropped graphic tee": "크롭 그래픽 티셔츠",
  "cropped hoodie": "크롭 후드티",
  "cropped leather jacket": "크롭 가죽 재킷",
  "crotchless panties": "밑트임 팬티",
  "cut skirt": "트임 치마",
  "cut-out shoulder top": "컷아웃 숄더 탑",
  "cycle shorts": "사이클 쇼츠",
  "daisy": "데이지 장식",
  "dance shirt": "댄스 셔츠",
  "dance shorts": "댄스 반바지",
  "dark pendant": "어둠의 펜던트",
  "dark trousers": "어두운색 바지",
  "deep frame glasses": "두꺼운 뿔테 안경",
  "denim panties": "데님 팬티",
  "denim shirt": "청남방",
  "denim shorts": "청반바지",
  "denim thong": "데님 T팬티",
  "dirndl blouse": "던들 블라우스",
  "dirndl skirt": "던들 치마",
  "dirndl skirt with apron": "앞치마가 있는 던들 치마",
  "diving suit": "잠수복",
  "diving suit bottom": "잠수복 하의",
  "diving suit bottoms": "잠수복 하의",
  "doctor's coat": "의사 가운",
  "doggy muzzle": "개 입마개",
  "doggy sou'wester": "강아지 방수모",
  "dolphin shorts": "돌핀 팬츠",
  "double breasted jacket": "더블 브레스트 재킷",
  "double strap sandals": "이중 끈 샌들",
  "dress sandals": "드레스 샌들",
  "dress shirt": "드레스 셔츠",
  "drop arm tank top": "드롭 암 탱크탑",
  "durag": "듀래그",
  "elegant knee-high socks": "우아한 니삭스",
  "elegant socks": "우아한 양말",
  "esoteric spectacles": "비밀스러운 안경",
  "evangelist's bloomers": "전도사 블루머",
  "evangelist's uniform": "전도사 유니폼",
  "evening gown": "이브닝 가운",
  "evening gown skirt": "이브닝 가운 치마",
  "evening gown top": "이브닝 가운 상의",
  "evergreen dress": "상록수 드레스",
  "exorcist's cassock": "퇴마사 수단",
  "exorcist's cassock trousers": "퇴마사 수단 바지",
  "exorcist's habit": "퇴마사 수도복",
  "exorcist's habit skirt": "퇴마사 수도복 치마",
  "eyepatch": "안대",
  "familiar collar": "사역마 목줄",
  "fancy swan lake dress": "화려한 백조의 호수 드레스",
  "fancy swan lake skirt": "화려한 백조의 호수 치마",
  "feather duster": "먼지떨이",
  "feather necklace": "깃털 목걸이",
  "feathered cap": "깃털 달린 모자",
  "feathered hair clip": "깃털 머리핀",
  "fedora": "페도라",
  "festive jumper": "축제용 점퍼",
  "fetish chastity belt": "페티시 정조대",
  "fetish chastity cage": "페티시 정조대 케이지",
  "field boots": "필드 부츠",
  "fingerless gloves": "반장갑",
  "fish embroidery hat": "물고기 자수 모자",
  "fish hairpin": "물고기 머리핀",
  "fish hat": "물고기 모자",
  "fish want me hat": "'물고기가 날 원해' 모자",
  "fishing rod": "낚싯대",
  "fishnet ankle socks": "망사 발목 양말",
  "fishnet garter stockings": "망사 가터 스타킹",
  "fishnet kneehighs": "망사 니삭스",
  "fishnet stockings": "망사 스타킹",
  "fishnet tights": "망사 타이츠",
  "flannel": "플란넬 셔츠",
  "flannel scarf": "플란넬 스카프",
  "flat chastity cage": "평면형 정조대 케이지",
  "flat sandals": "플랫 샌들",
  "fleece jumper": "플리스 점퍼",
  "flippers": "오리발",
  "floral parasol": "꽃무늬 양산",
  "floral rain boots": "꽃무늬 장화",
  "floral ribbon trainers": "꽃무늬 리본 운동화",
  "floral socks": "꽃무늬 양말",
  "flower crown": "화관",
  "flower hairpin": "꽃 머리핀",
  "flowing robe": "나부끼는 로브",
  "flowy sleeve top": "하늘하늘한 소매 탑",
  "football shirt": "축구 유니폼 상의",
  "football shorts": "축구 유니폼 반바지",
  "forearm crutch": "목발",
  "foreign football helmet": "미식축구 헬멧",
  "foreign football shirt": "미식축구 셔츠",
  "foreign football shorts": "미식축구 반바지",
  "foreign school swimsuit": "외국 학교 수영복",
  "foreign school swimsuit bottom": "외국 학교 수영복 하의",
  "formal trousers": "정장 바지",
  "fox mask": "여우 가면",
  "fox scarf": "여우 스카프",
  "free use collar": "프리유즈 목줄",
  "free use collar with leash": "리드줄 달린 프리유즈 목줄",
  "frilly rose wedding suit": "프릴 장미 웨딩 정장",
  "frilly rose wedding suit trousers": "프릴 장미 웨딩 정장 바지",
  "froggy coat": "개구리 우비",
  "froggy hood": "개구리 우비 모자",
  "froggy skirt": "개구리 우비 치마",
  "froggy sou'wester": "개구리 방수모",
  "full body leotard": "전신 레오타드",
  "full body leotard bottom": "전신 레오타드 하의",
  "fur beret": "털 베레모",
  "fur beret with pompom": "방울 달린 털 베레모",
  "fur boa": "깃털 보아",
  "fur boots": "털부츠",
  "fur cap": "털모자",
  "futuristic bodysuit": "미래지향적 바디슈트",
  "futuristic bodysuit pants": "미래지향적 바디슈트 바지",
  "futuristic shades": "미래지향적 선글라스",
  "fuzzy knee socks": "보송보송한 니삭스",
  "fuzzy-bow boots": "털 리본 부츠",
  "G-string": "G스트링",
  "gag": "재갈",
  "gag and blindfold": "재갈과 안대",
  "gakuran": "가쿠란",
  "garter stockings": "가터 스타킹",
  "gas mask": "방독면",
  "gemstone necklace": "보석 목걸이",
  "geta": "게타",
  "ghost jumper": "유령 점퍼",
  "ghost sheet": "유령 시트",
  "gift wrap bottom": "선물 포장 하의",
  "gift wrap bow": "선물 포장 리본",
  "gift wrap footwrap": "선물 포장 발싸개",
  "gift wrap top": "선물 포장 상의",
  "gift wrapping bottom": "선물 포장 끈 하의",
  "gift wrappings": "선물 포장 끈",
  "girl's gym socks": "여학생 체육복 양말",
  "girl's oversized sweater": "여성용 오버핏 스웨터",
  "girl's oversized sweater bottom": "여성용 오버핏 스웨터 하의",
  "girl's sweater": "여성용 스웨터",
  "glasses": "안경",
  "glowstick": "야광봉",
  "gold anklets": "금발찌",
  "gold bracelets": "금팔찌",
  "gold chain": "금목걸이",
  "gold chastity belt": "황금 정조대",
  "gold choker": "금 초커",
  "gold hairpin": "금 머리핀",
  "gold shackles": "황금 수갑",
  "gothic choker": "고딕 초커",
  "gothic crown": "고딕 왕관",
  "gothic gown": "고딕 가운",
  "gothic gown top": "고딕 가운 상의",
  "gothic jacket": "고딕 재킷",
  "gothic jacket and vest": "고딕 재킷과 조끼",
  "gothic skirt": "고딕 치마",
  "gothic trousers": "고딕 바지",
  "gothic witch dress": "고딕 마녀 드레스",
  "gothic witch hat": "고딕 마녀 모자",
  "gothic witch skirt": "고딕 마녀 치마",
  "gown skirt": "가운 치마",
  "graphic tee": "그래픽 티셔츠",
  "green apple hairpin": "풋사과 머리핀",
  "grey cardigan": "회색 가디건",
  "grey sweater": "회색 스웨터",
  "gym bag": "체육관 가방",
  "gym bloomers": "체육복 블루머",
  "gym shirt": "체육복 상의",
  "gym shorts": "체육복 반바지",
  "hair clips": "머리핀들",
  "hairpin": "머리핀",
  "half moon glasses": "반달 안경",
  "halter sundress": "홀터넥 여름 원피스",
  "halter sundress skirt": "홀터넥 여름 원피스 치마",
  "hanfu": "한푸",
  "hanfu skirt": "한푸 치마",
  "harem pants": "하렘 팬츠",
  "harem vest": "하렘 조끼",
  "harness panties": "하네스 팬티",
  "harnessbra": "하네스 브래지어",
  "hat with pompom": "방울 달린 모자",
  "headband": "헤어밴드",
  "heart balloon": "하트 풍선",
  "heart choker": "하트 초커",
  "heart hairpin": "하트 머리핀",
  "heart hand warmer": "하트 손난로",
  "heart jumper": "하트 점퍼",
  "heart purse": "하트 핸드백",
  "heart sunglasses": "하트 선글라스",
  "heeled boots": "힐 부츠",
  "heeled trainers": "굽 있는 운동화",
  "hi-vis jacket": "형광 재킷",
  "high heel ankle boots": "하이힐 앵클 부츠",
  "high top trainers": "하이탑 운동화",
  "high-waisted skirt": "하이웨이스트 치마",
  "highwaisted microkini bottom": "하이웨이스트 마이크로 비키니 하의",
  "holy pendant": "신성한 펜던트",
  "holy stole": "신성한 영대",
  "hoodie": "후드티",
  "hoodie hood": "후드티 모자",
  "horsebit loafers": "홀스빗 로퍼",
  "hot pants": "핫팬츠",
  "hunting coat": "사냥용 코트",
  "ice skates": "아이스 스케이트",
  "initiate's robe": "수련자 로브",
  "initiate's robe skirt": "수련자 로브 치마",
  "iron chain": "철사슬",
  "islander mask": "원주민 가면",
  "ivory necklace": "상아 목걸이",
  "jacaranda vest": "자카란다 조끼",
  "jacket": "재킷",
  "janet dress": "자넷 드레스",
  "janet dress skirt": "자넷 드레스 치마",
  "jasper pendant": "벽옥 펜던트",
  "jean miniskirt": "청미니스커트",
  "jeans": "청바지",
  "jingle-bell dress": "징글벨 드레스",
  "jingle-bell skirt": "징글벨 치마",
  "jockstrap": "작스트랩",
  "jorts": "청반바지",
  "jumper": "점퍼",
  "jumpsuit": "점프슈트",
  "jumpsuit bottoms": "점프슈트 하의",
  "jumpsuit shirt": "점프슈트 셔츠",
  "jumpsuit top": "점프슈트 상의",
  "jumpsuit trousers": "점프슈트 바지",
  "karate jacket": "가라테 도복 상의",
  "karate trousers": "가라테 도복 바지",
  "keyhole dress": "가슴 트임 드레스",
  "keyhole skirt": "가슴 트임 치마 하의",
  "khakis": "카키 팬츠",
  "kilt": "킬트",
  "kimono": "기모노",
  "kimono bottoms": "기모노 하의",
  "kimono skirt": "기모노 치마",
  "kitten heels": "키튼 힐",
  "kitty ears": "새끼고양이 귀 머리띠",
  "kitty muzzle": "고양이 입마개",
  "kitty neck cushion": "고양이 목 쿠션",
  "kitty sou'wester": "고양이 방수모",
  "kittycat hat": "아기고양이 모자",
  "knee fur boots": "무릎 털 부츠",
  "knee plaster": "무릎 반창고",
  "knee-high sports socks": "무릎 스포츠 양말",
  "knit cuff ankle boots": "니트 커프 앵클 부츠",
  "lab coat": "실험실 가운",
  "lab trousers": "실험실 바지",
  "lace arm warmers": "레이스 암워머",
  "lace bra": "레이스 브래지어",
  "lace choker": "레이스 초커",
  "lace nightgown": "레이스 잠옷",
  "lace nightgown skirt": "레이스 잠옷 치마",
  "lace over-the-knee socks": "레이스 오버니삭스",
  "lace panties": "레이스 팬티",
  "lace parasol": "레이스 양산",
  "lace socks": "레이스 양말",
  "lace socks with bows": "나비리본 레이스 양말",
  "lace socks with ribbons": "리본 레이스 양말",
  "lace tights": "레이스 타이츠",
  "lace up heels": "레이스업 힐",
  "lace up mary janes": "레이스업 메리 제인",
  "laced-up heeled boots": "레이스업 힐 부츠",
  "lapelled waistcoat": "라펠 조끼",
  "large beret": "큰 베레모",
  "large bow beret": "큰 리본 베레모",
  "large lace bow": "큰 레이스 리본",
  "large ribbon tie": "큰 리본 타이",
  "large sailor's hat": "큰 세일러 모자",
  "large towel": "대형 수건",
  "large towel bottom": "대형 수건 하의",
  "latex leotard": "라텍스 레오타드",
  "latex leotard bottom": "라텍스 레오타드 하의",
  "layered shirt": "레이어드 셔츠",
  "layered skirt": "레이어드 치마",
  "leaf corset": "나뭇잎 코르셋",
  "leaf shirt": "나뭇잎 셔츠",
  "leaf skirt": "나뭇잎 치마",
  "leather collar": "가죽 목줄",
  "leather collar with leash": "리드줄 달린 가죽 목줄",
  "leather crop top": "가죽 크롭탑",
  "leather dress": "가죽 드레스",
  "leather harness": "가죽 하네스",
  "leather jacket": "가죽 재킷",
  "leather leggings": "가죽 레깅스",
  "leather miniskirt": "가죽 미니스커트",
  "leather pants": "가죽 바지",
  "leather shorts": "가죽 반바지",
  "leather skirt": "가죽 치마",
  "leather thighhighs": "가죽 허벅지 부츠",
  "leather top": "가죽 상의",
  "leather trousers": "가죽 바지",
  "leather vest": "가죽 조끼",
  "lederhosen": "레더호젠",
  "lederhosen bottoms": "레더호젠 하의",
  "legwarmers": "레그워머",
  "leotard": "레오타드",
  "leotard bottom": "레오타드 하의",
  "letterman jacket": "야구 점퍼",
  "life vest": "구명조끼",
  "light-up trainers": "발광 운동화",
  "loincloth": "샅바",
  "lolita bonnet": "롤리타 보닛",
  "lolita dress": "로리타 드레스",
  "lolita headband": "롤리타 헤어밴드",
  "lolita lace nightgown": "로리타 레이스 잠옷",
  "lolita maid": "로리타 메이드",
  "lolita maid headband": "롤리타 메이드 헤어밴드",
  "lolita night cap": "롤리타 수면 모자",
  "lolita nun's habit": "롤리타 수녀복",
  "lolita nun's habit skirt": "롤리타 수녀복 치마",
  "lolita nun's veil": "롤리타 수녀 베일",
  "lolita skirt": "롤리타 치마",
  "long boots": "롱부츠",
  "long cut skirt": "긴 트임 치마",
  "long holy stole": "긴 신성한 영대",
  "long johns": "내복 바지",
  "long lapelled waistcoat": "롱 라펠 조끼",
  "long leather gloves": "가죽 롱글러브",
  "long nun's habit": "긴 수녀복",
  "long nun's habit skirt": "긴 수녀복 치마",
  "long nun's veil": "긴 수녀 베일",
  "long puff boots": "롱 퍼프 부츠",
  "long rose wedding veil": "긴 장미 웨딩 베일",
  "long school skirt": "긴 교복 치마",
  "long skirt": "롱스커트",
  "long waistcoat": "롱 조끼",
  "long-sleeved shirt": "긴팔 셔츠",
  "loose pyjama bottoms": "헐렁한 잠옷 바지",
  "loose socks": "루즈삭스",
  "lotus skirt": "연꽃 치마",
  "love locket": "하트 로켓",
  "low frame glasses": "반뿔테 안경",
  "low rise jeans": "로우라이즈 청바지",
  "low-neck dress": "가슴이 깊게 파인 드레스",
  "luggage": "여행 가방",
  "maid band": "메이드 머리띠",
  "maid dress": "메이드복",
  "maid skirt": "메이드복 치마",
  "mary jane heels": "메리 제인 힐",
  "mary janes": "메리 제인",
  "medical eyepatch": "의료용 안대",
  "men's garter socks": "남성용 가터 양말",
  "mermaid dress": "머메이드 드레스",
  "mesh shirt": "망사 셔츠",
  "messenger bag": "메신저 백",
  "micro pleated skirt": "마이크로 주름치마",
  "microkini bottom": "마이크로 비키니 하의",
  "microkini bottoms": "마이크로 비키니 하의",
  "microkini top": "마이크로 비키니 상의",
  "military beret": "군용 베레모",
  "milkmaid dress": "밀크메이드 드레스",
  "mini kimono": "미니 기모노",
  "mini kimono skirt": "미니 기모노 치마",
  "mini pumpkin": "미니 호박 장식",
  "mini rose wedding dress": "미니 장미 웨딩 드레스",
  "mini rose wedding dress skirt": "미니 장미 웨딩 드레스 치마",
  "mini snowman": "미니 눈사람 모자",
  "mining helmet": "광부 헬멧",
  "miniskirt": "미니스커트",
  "mischievous socks": "장난꾸러기 양말",
  "mismatched socks": "짝짝이 양말",
  "mismatched thighhighs": "짝짝이 허벅지 스타킹",
  "mittens": "벙어리장갑",
  "monk robe top": "수도사 로브 상의",
  "monk robes": "수도사 로브 하의",
  "monk's habit": "수도복",
  "monk's habit skirt": "수도복 치마",
  "monk's sparring habit": "수도사의 대련복",
  "monk's sparring loincloth": "수도사 대련용 샅바",
  "monocle": "단안경",
  "monster hood": "괴물 모자",
  "monster hoodie": "괴물 후드티",
  "monster skirt": "괴물 치마",
  "moon pyjama bottoms": "달무늬 잠옷 바지",
  "moon pyjama shirt": "달무늬 잠옷 셔츠",
  "mummy facewrap": "미라 얼굴 붕대",
  "mummy skirt": "미라 붕대 치마",
  "mummy top": "미라 붕대 상의",
  "muzzle": "입마개",
  "naked": "알몸",
  "necktie": "넥타이",
  "newsboy cap": "빵모자",
  "night cap": "수면 모자",
  "nightgown": "잠옷",
  "nipple pasties": "유두 가리개",
  "novice nun's habit": "초급 수녀복",
  "novice nun's habit skirt": "초급 수녀복 치마",
  "novice nun's veil": "초급 수녀 베일",
  "nun robe skirt": "수녀 로브 치마",
  "nun robe top": "수녀 로브 상의",
  "nun's habit": "수녀복",
  "nun's habit skirt": "수녀복 치마",
  "nun's sparring habit": "수녀의 대련복",
  "nun's sparring skirt": "수녀의 대련복 치마",
  "nun's veil": "수녀 베일",
  "nurse dress": "간호사복",
  "nurse hat": "간호사 캡",
  "nurse skirt": "간호사복 치마",
  "nurse socks": "간호사 양말",
  "nurse's coat": "간호사 가운",
  "off-shoulder lace top": "오프숄더 레이스 탑",
  "off-shoulder sweater dress": "오프숄더 스웨터 드레스",
  "one-shoulder top": "원숄더 탑",
  "open shoulder lolita dress": "오프숄더 롤리타 드레스",
  "open shoulder sweater": "오프숄더 스웨터",
  "open shoulder sweater bottom": "오프숄더 스웨터 하의",
  "open shoulders crop top": "오프숄더 크롭탑",
  "open-shoulders top": "오픈 숄더 탑",
  "open-side skort": "옆트임 치마바지",
  "over-the-knee boots": "오버니 부츠",
  "overall bottoms": "멜빵바지 하의",
  "overalls": "멜빵바지",
  "oversized button-down": "오버핏 버튼다운 셔츠",
  "oversized button-down bottom": "오버핏 버튼다운 셔츠 하의",
  "oversized graphic tee": "오버핏 그래픽 티셔츠",
  "oversized hoodie": "오버사이즈 후드티",
  "oversized hoodie hood": "오버핏 후드티 모자",
  "oversized sweater": "오버핏 스웨터",
  "oversized sweater bottom": "오버핏 스웨터 하의",
  "oversized t-shirt": "오버사이즈 티셔츠",
  "paddock boots": "패독 부츠",
  "panties": "팬티",
  "panty gag": "팬티 재갈",
  "paper fan": "부채",
  "paper parasol": "종이 양산",
  "parasol": "양산",
  "patient gown": "환자복",
  "patient gown skirt": "환자복 치마",
  "patterned dress": "패턴 드레스",
  "patterned dress socks": "무늬 있는 정장 양말",
  "patterned skirt": "패턴 치마",
  "peacoat": "피코트",
  "pencil miniskirt": "H라인 미니스커트",
  "pencil skirt": "H라인 스커트",
  "penis gag": "자지 재갈",
  "penny loafers": "페니 로퍼",
  "pimp hat": "포주 모자",
  "pimp suit jacket": "포주 정장 상의",
  "pimp suit trousers": "포주 정장 바지",
  "pine top": "소나무 상의",
  "pinwheel": "바람개비",
  "placeholder": "플레이스홀더",
  "plaid school pinafore": "체크무늬 교복 피나포어",
  "plaid school shorts": "체크무늬 교복 반바지",
  "plaid school skirt": "체크무늬 교복 치마",
  "plaid school trousers": "체크무늬 교복 바지",
  "plain bra": "무지 브래지어",
  "plain over-the-knee socks": "무지 오버니삭스",
  "plain panties": "무지 팬티",
  "plain thighhighs": "무지 허벅지 스타킹",
  "plant skirt": "식물 치마",
  "plant top": "식물 상의",
  "plaster": "밴드",
  "plastic nurse dress": "비닐 간호사복",
  "plastic nurse hat": "비닐 간호사 캡",
  "plastic nurse skirt": "비닐 간호사복 치마",
  "platform ankle boots": "플랫폼 앵클 부츠",
  "platform clogs with fur": "털 달린 플랫폼 클로그",
  "platform heels": "통굽 힐",
  "platform loafers": "플랫폼 로퍼",
  "platform mary janes": "통굽 메리 제인",
  "pleated joggers": "주름 조거 팬츠",
  "plunging neckline shirt": "깊게 파인 셔츠",
  "police shirt": "경찰 셔츠",
  "police skirt": "경찰 치마",
  "police trousers": "경찰 바지",
  "polka dot rain boots": "물방울무늬 장화",
  "polka dot socks": "땡땡이 양말",
  "polo shirt": "폴로 셔츠",
  "pom poms": "응원 수술",
  "pompom scarf": "폼폼 스카프",
  "preppy shorts uniform": "단정한 반바지 교복",
  "preppy skirt uniform": "단정한 치마 교복",
  "princess dress": "공주 드레스",
  "prison jumpsuit": "죄수복 점프슈트",
  "prison jumpsuit trousers": "죄수복 점프슈트 바지",
  "prison shirt": "죄수복 상의",
  "prison trousers": "죄수복 바지",
  "puff boots": "퍼프 부츠",
  "puff sleeve a-line dress": "퍼프 소매 A라인 드레스",
  "puffer jacket": "패딩 재킷",
  "puffy shorts": "호박바지",
  "pumpkin dress": "호박 드레스",
  "pumpkin hat": "호박 모자",
  "pumpkin skirt": "호박 치마",
  "punk leather jacket": "펑크 가죽 재킷",
  "punk shades": "펑크 선글라스",
  "puppy neck cushion": "강아지 목 쿠션",
  "purse": "핸드백",
  "push up bra": "푸시업 브래지어",
  "pyjama bottoms": "잠옷 바지",
  "pyjama shirt": "잠옷 셔츠",
  "raccoon cap": "너구리 가죽 모자",
  "racing helmet": "레이싱 헬멧",
  "racing silks": "기수복",
  "rag skirt": "누더기 치마",
  "rag top": "누더기 상의",
  "ragged dress": "누더기 드레스",
  "ragged dress skirt": "누더기 드레스 치마",
  "rain bottoms": "우의 바지",
  "rain coat": "우비",
  "ramshackle hunting coat": "허름한 사냥용 코트",
  "reading glasses": "돋보기 안경",
  "regal parasol": "고급 양산",
  "reindeer slippers": "순록 슬리퍼",
  "retro shorts": "레트로 반바지",
  "retro top": "레트로 상의",
  "retro trousers": "레트로 바지",
  "rib-knit ankle socks": "골지 발목 양말",
  "rib-knit socks": "골지 양말",
  "ribbon nightgown": "리본 잠옷",
  "ribbon platform heels": "리본 통굽 힐",
  "ribbon scarf": "리본 스카프",
  "ribbon stockings": "리본 스타킹",
  "ribbon tie": "리본 타이",
  "ribbons": "리본 다발",
  "riding helmet": "승마 헬멧",
  "riding top": "승마 상의",
  "riding trousers": "승마 바지",
  "ringed collar": "고리 달린 목줄",
  "ripped tights": "찢어진 타이츠",
  "ritual robes": "의식용 로브",
  "ritual skirt": "의식용 치마",
  "robe top": "로브 상의",
  "robes": "로브 하의",
  "rococo midi dress": "로코코 미디 드레스",
  "ropes": "밧줄",
  "rose platform heels": "장미 플랫폼 힐",
  "rose pumps": "장미 펌프스",
  "rose wedding dress": "장미 웨딩 드레스",
  "rose wedding dress skirt": "장미 웨딩 드레스 치마",
  "rose wedding suit": "장미 웨딩 정장",
  "rose wedding suit trousers": "장미 웨딩 정장 바지",
  "rose wedding veil": "장미 웨딩 베일",
  "round shades": "둥근 선글라스",
  "ruffled blouse": "러플 블라우스",
  "ruffled kneehighs": "러플 무릎 양말",
  "ruffled long skirt": "러플 롱스커트",
  "ruffled nightgown": "프릴 잠옷",
  "ruffled socks": "러플 양말",
  "ruffled thighhighs": "러플 허벅지 스타킹",
  "ruined suit": "망가진 정장",
  "ruined trousers": "망가진 바지",
  "sage witch hat": "현자 마녀 모자",
  "sailor ribbon": "세일러 리본",
  "sailor shirt": "세일러 셔츠",
  "sailor shorts": "세일러 반바지",
  "sailor trousers": "세일러 바지",
  "sandals": "샌들",
  "sarong": "사롱",
  "satin ribbon heels": "새틴 리본 힐",
  "scarecrow hat": "허수아비 모자",
  "scarecrow shirt": "허수아비 셔츠",
  "scarecrow skirt": "허수아비 치마",
  "scarf": "목도리",
  "school blazer": "교복 블레이저",
  "school blouse": "교복 블라우스",
  "school cardigan": "교복 가디건",
  "school pinafore": "교복 피나포어",
  "school shirt": "교복 셔츠",
  "school shoes": "실내화",
  "school shorts": "교복 반바지",
  "school shoulder bag": "학교 숄더백",
  "school skirt": "교복 치마",
  "school sweater vest": "교복 스웨터 조끼",
  "school swim bottoms": "학교 수영복 바지",
  "school swim shorts": "학교 수영복 반바지",
  "school swim top": "학교 수영복 상의",
  "school swimsuit": "학교 수영복",
  "school swimsuit bottom": "학교 수영복 하의",
  "school swimsuit bottoms": "학교 수영복 하의",
  "school swimsuit top": "학교 수영복 상의",
  "school trousers": "교복 바지",
  "scout shirt": "스카우트 셔츠",
  "scout shorts": "스카우트 반바지",
  "seaweed skirt": "해초 치마",
  "seaweed top": "해초 상의",
  "security trousers": "경비 바지",
  "security vest": "경비 조끼",
  "see-through swim bottoms": "시스루 수영복 하의",
  "see-through swimsuit": "시스루 수영복",
  "serafuku": "세일러복",
  "serafuku dress": "세일러복 드레스",
  "serafuku dress skirt": "세일러복 드레스 치마",
  "sexy butler shorts": "섹시한 집사 반바지",
  "sexy butler top": "섹시한 집사 상의",
  "sexy nun's gloves": "섹시한 수녀 장갑",
  "sexy nun's habit": "섹시한 수녀복",
  "sexy nun's habit skirt": "섹시한 수녀복 치마",
  "sexy nun's ornate veil": "화려한 섹시 수녀 베일",
  "sexy nun's stockings": "섹시한 수녀 스타킹",
  "sexy nun's veil": "섹시한 수녀 베일",
  "sexy priest's shorts": "섹시한 사제복 반바지",
  "sexy priest's vestments": "섹시한 사제복",
  "shadbelly coat": "승마용 연미복",
  "shark slippers": "상어 슬리퍼",
  "sheer lace pyjama": "얇은 레이스 파자마",
  "sheer leggings": "시어 레깅스",
  "sheer stockings": "살구색 스타킹",
  "shibari ropes": "귀갑묶기 밧줄",
  "shibari ropes bottom": "결박 밧줄 하의",
  "shield shades": "고글 선글라스",
  "shirt": "셔츠",
  "shirt and blazer": "셔츠와 블레이저",
  "shirtless suit": "맨몸 정장 상의",
  "short ballgown": "짧은 무도회 드레스",
  "short ballgown skirt": "짧은 무도회 드레스 치마",
  "short cheongsam": "미니 치파오",
  "short cheongsam skirt": "미니 치파오 치마",
  "short cut skirt": "짧은 트임 치마",
  "short keyhole cheongsam": "짧은 가슴 트임 치파오",
  "short keyhole cheongsam skirt": "짧은 가슴 트임 치파오 치마",
  "short sailor shirt": "짧은 세일러 셔츠",
  "short school skirt": "짧은 교복 치마",
  "short sleeve button up": "반팔 버튼업 셔츠",
  "short tie": "짧은 넥타이",
  "shortalls": "반바지 멜빵",
  "shorts": "반바지",
  "shrine maiden robes": "무녀복",
  "shrine maiden skirt": "무녀복 치마",
  "silky hair bow": "실크 머리 리본",
  "simple school skirt": "심플한 교복 치마",
  "single breasted jacket": "싱글 브레스트 재킷",
  "skeleton bottoms": "해골 바지",
  "skeleton mask": "해골 마스크",
  "skeleton outfit": "해골 옷",
  "skimpy leotard": "노출이 심한 레오타드",
  "skimpy leotard bottom": "노출이 심한 레오타드 하의",
  "skimpy lolita dress": "노출이 심한 롤리타 드레스",
  "skimpy lolita skirt": "노출이 심한 롤리타 치마",
  "skirt": "치마",
  "skulduggery mask": "도둑 복면",
  "skull jumper": "해골 점퍼",
  "slacks": "슬랙스",
  "sleeping mask": "수면 마스크",
  "sleeveless jingle-bell dress": "민소매 징글벨 드레스",
  "sleeveless jingle-bell skirt": "민소매 징글벨 치마",
  "slim-fit cargo pants": "슬림핏 카고 팬츠",
  "slut shirt": "야한 셔츠",
  "small bunny hairpin": "작은 토끼 머리핀",
  "small chastity cage": "소형 정조대 케이지",
  "small heart hairpin": "작은 하트 머리핀",
  "small sailor's hat": "작은 세일러 모자",
  "small tulip hairpin": "작은 튤립 머리핀",
  "snowball heels": "스노우볼 힐",
  "soft slippers": "부드러운 슬리퍼",
  "sou'wester": "방수모",
  "speedo": "삼각 수영복",
  "spiked collar": "가시 목줄",
  "spiked collar with leash": "리드줄 달린 가시 목줄",
  "spirit mask": "정령 가면",
  "split dress": "옆트임 드레스",
  "split dress skirt": "옆트임 드레스 치마",
  "sports bra": "스포츠 브래지어",
  "sports jersey": "스포츠 져지",
  "sports socks": "스포츠 양말",
  "square shades": "사각 선글라스",
  "star hairpin": "별 머리핀",
  "star purse": "별무늬 핸드백",
  "star pyjama shirt": "별무늬 잠옷 셔츠",
  "star pyjama shorts": "별무늬 잠옷 반바지",
  "starry witch hat": "별무늬 마녀 모자",
  "stockings": "스타킹",
  "stone pendant": "돌 펜던트",
  "straight leg trousers": "일자 바지",
  "straightjacket": "구속복",
  "straightjacket bottom": "구속복 하의",
  "strapless bra": "끈 없는 브래지어",
  "straw flower hat": "밀짚 꽃모자",
  "straw hat": "밀짚모자",
  "strawberry slippers": "딸기 슬리퍼",
  "striped bra": "줄무늬 브래지어",
  "striped kneehighs": "줄무늬 무릎 양말",
  "striped leg warmers": "줄무늬 레그워머",
  "striped panties": "줄무늬 팬티",
  "striped sweater": "줄무늬 스웨터",
  "striped thighhighs": "줄무늬 허벅지 스타킹",
  "stripper heels": "스트리퍼 힐",
  "succubus gloves": "서큐버스 장갑",
  "succubus heels": "서큐버스 힐",
  "succubus lower back wings": "서큐버스 허리 날개",
  "succubus top": "서큐버스 상의",
  "suede pumps": "스웨이드 펌프스",
  "suit trousers": "정장 바지",
  "sundress": "여름 원피스",
  "sundress skirt": "여름 원피스 치마",
  "sundress top": "여름 원피스 상의",
  "surgical mask": "의료용 마스크",
  "suspender long lace skirt": "멜빵 롱 레이스 치마",
  "suspender skirt": "멜빵 치마",
  "suspenders": "멜빵",
  "swan feathers": "백조 깃털 장식",
  "swan lake dress": "백조의 호수 드레스",
  "swan lake skirt": "백조의 호수 치마",
  "swan tiara": "백조 티아라",
  "sweater": "스웨터",
  "sweater vest": "스웨터 조끼",
  "sweatpants": "스웨트팬츠",
  "sweet lolita parasol": "스위트 롤리타 양산",
  "swim shirt": "수영복 셔츠",
  "swim shirt_old": "수영복 셔츠(구)",
  "swim shorts": "수영 반바지",
  "swimshorts": "수영 반바지",
  "swimming goggles": "수경",
  "swimsuit": "수영복",
  "swimsuit bottom": "수영복 하의",
  "t-shirt": "티셔츠",
  "t-strap heels": "T-스트랩 힐",
  "tabi": "일본식 버선",
  "tam o' shanter": "빵모자",
  "tank top": "탱크탑",
  "tape": "테이프",
  "tape gag": "테이프 재갈",
  "teacher's slacks": "선생님 슬랙스",
  "teacher's uniform": "선생님 제복",
  "teddy backpack": "곰인형 배낭",
  "thigh-high heeled boots": "허벅지 힐 부츠",
  "thong": "T팬티",
  "tie front dress": "앞묶음 드레스",
  "tie side bikini bottoms": "옆매듭 비키니 하의",
  "tie-front top": "앞매듭 상의",
  "tights": "타이츠",
  "top hat": "실크해트",
  "torn hunting trousers": "찢어진 사냥용 바지",
  "torn jeans": "찢어진 청바지",
  "tote bag": "토트백",
  "towel skirt": "수건 치마",
  "towel top": "수건 상의",
  "tracksuit bottoms": "트레이닝 바지",
  "tracksuit jacket": "트레이닝 재킷",
  "tracksuit top": "트레이닝 복 상의",
  "traditional maid band": "전통 메이드 머리띠",
  "traditional maid dress": "전통 메이드복",
  "traditional maid skirt": "전통 메이드복 치마",
  "trainers": "운동화",
  "transparent nurse dress": "투명 간호사복",
  "transparent nurse hat": "투명 간호사 캡",
  "transparent nurse skirt": "투명 간호사복 치마",
  "trench coat": "트렌치 코트",
  "trousers": "바지",
  "tube top": "튜브탑",
  "tulip hairpin": "튤립 머리핀",
  "turtleneck": "터틀넥",
  "turtleneck jumper": "터틀넥 점퍼",
  "turtleneck leotard": "터틀넥 레오타드",
  "turtleneck leotard bottom": "터틀넥 레오타드 하의",
  "tuxedo": "턱시도",
  "tuxedo jacket": "턱시도 재킷",
  "tuxedo shirt": "턱시도 셔츠",
  "tuxedo shoes": "턱시도 구두",
  "tuxedo trousers": "턱시도 바지",
  "twill joggers": "트윌 조거 팬츠",
  "umbrella": "우산",
  "umbrella hat": "우산 모자",
  "unbound straightjacket": "풀린 구속복",
  "unbound straightjacket bottom": "풀린 구속복 하의",
  "undershirt": "속옷 셔츠",
  "uniform shirt": "제복 셔츠",
  "uniform trousers": "제복 바지",
  "unitard": "유니타드",
  "unitard bottom": "유니타드 하의",
  "utility vest": "다용도 조끼",
  "utility vest with shirt": "셔츠가 있는 다용도 조끼",
  "v neck": "V넥",
  "vampire jacket": "뱀파이어 재킷",
  "vampire trousers": "뱀파이어 바지",
  "vest": "조끼",
  "Victorian maid cap": "빅토리아풍 메이드 캡",
  "Victorian maid dress": "빅토리아풍 메이드복",
  "Victorian maid skirt": "빅토리아풍 메이드복 치마",
  "vines": "덩굴",
  "vintage lace panties": "빈티지 레이스 팬티",
  "vintage pants": "빈티지 바지",
  "vintage pantsuit": "빈티지 바지 정장",
  "vintage skirt": "빈티지 치마",
  "vintage skirtsuit": "빈티지 스커트 정장",
  "vintage suitcase": "빈티지 수트케이스",
  "virgin killer": "동정 죽이는 스웨터",
  "virgin killer dress": "동정 죽이는 스웨터 드레스",
  "virgin killer skirt": "동정 죽이는 스웨터 치마",
  "visor": "썬캡",
  "waist apron": "허리 에이프런",
  "waistcoat": "조끼",
  "waiter's shirt": "웨이터 셔츠",
  "waiter's trousers": "웨이터 바지",
  "waitress skirt": "웨이트리스 치마",
  "waitress uniform": "웨이트리스 유니폼",
  "wedge sandals": "웨지 샌들",
  "wellies": "장화",
  "whistle": "호루라기",
  "white skirt": "흰색 치마",
  "white trousers": "흰색 바지",
  "wide brim sun hat": "챙 넓은 모자",
  "wide leg trousers": "와이드 팬츠",
  "wingtips": "윙팁 구두",
  "winter jacket": "겨울 재킷",
  "witch dress": "마녀 드레스",
  "witch dress skirt": "마녀 드레스 치마",
  "witch hat": "마녀 모자",
  "witch shoes": "마녀 구두",
  "witch skirt": "마녀 치마",
  "wolf muzzle": "늑대 입마개",
  "wool scarf": "양모 스카프",
  "woolen jumper": "양모 점퍼",
  "work boots": "작업화",
  "work gloves": "작업용 장갑",
  "wrinkled long boots": "주름진 롱 부츠",
  "wrist cuffs": "손목 수갑",
  "yoga pants": "요가 팬츠",
  "zipped leather crop top": "지퍼 가죽 크롭탑",
  "zipped leather top": "지퍼 가죽 상의",
  "zori": "조리",

  "aviator hat": "비행사 모자",
  "collar dress": "칼라 드레스",
  "denim pinafore": "데님 피나포어",
  "denim skirt": "데님 치마",
  "flannel shirt": "플란넬 셔츠",
  "floral sundress": "꽃무늬 선드레스",
  "frilled sundress": "프릴 선드레스",
  "harness garter stockings": "하네스 가터 스타킹",
  "jersey shirt": "저지 셔츠",
  "kaiju bottoms": "괴수 의상 하의",
  "kaiju costume": "괴수 의상",
  "kaiju hood": "괴수 후드",
  "long sheer shirt": "긴 시스루 셔츠",
  "loose beanie": "헐렁한 비니",
  "off-shoulder puff sleeve top": "오프숄더 퍼프소매 상의",
  "patterned leggings": "무늬 레깅스",
  "rose": "장미",
  "rose eyepatch": "장미 안대",
  "ruffled swimsuit": "프릴 수영복",
  "sheer puff sleeve cardigan": "시스루 퍼프소매 가디건",
  "shell bikini bottom": "조개껍데기 비키니 하의",
  "shell bikini top": "조개껍데기 비키니 상의",
  "spat shoes": "스패츠 슈즈",
  "striped garter stockings": "줄무늬 가터 스타킹",
  "sun hat": "햇빛 가리개 모자",
  "swirly glasses": "소용돌이 안경",
  "teardrop glasses": "물방울 안경",
  "unbuttoned shorts": "단추 푼 반바지",
  "wood muzzle": "나무 입마개",
  /* 섹스 토이 */

  "dildo": "딜도",
  "small dildo": "소형 딜도",
  "length of anal beads": "애널 비즈",
  "anal beads": "애널 비즈",
  "bullet vibe": "불릿 바이브",
  "butt plug": "애널 플러그",
  "strap-on": "페니스 밴드",
  "strap-on horse cock": "말 자지 페니스 밴드",
  "strap-on knotted cock": "혹 달린 자지 페니스 밴드",
  "strap-on studded cock": "돌기형 자지 페니스 밴드",
  "lube": "윤활제",
  "stroker": "오나홀",
  "aphrodisiac pills": "최음제",
  "breast pump": "유축기",
  "strap-on dolphin cock": "돌고래 자지 페니스 밴드",
  "strap-on tentacle": "촉수 페니스 밴드",
  "wand vibe": "완드 바이브",
  "fantasy stroker": "판타지 오나홀",
  "horse dildo": "말 자지 딜도",
  "knotted dildo": "혹 달린 딜도",
  "dolphin dildo": "돌고래 딜도",
  "tentacle dildo": "촉수 딜도",
  "jeweled butt plug": "보석 장식 애널 플러그",
  "fox tail butt plug": "여우 꼬리 애널 플러그",
};

setup.getPatternName = function(patternKey) {
    if (!patternKey) return "";
    if (setup.patternNames && setup.patternNames[patternKey]) {
        return setup.patternNames[patternKey];
    }
    return patternKey;
};

window.KR.getGenderKR = function(gender) {
    switch(gender) {
        case "Female": return "암컷";
        case "Male": return "수컷";
        case "Hermaphrodite": return "자웅동체";
        default: return gender;
    }
};

/* 생물/촉수 종류·묘사 한글 번역. tentacles/statistics/containers/pregnancy/struggle.twee 등에서 사용. */
window.KR.tentacleDescDict = {
    "sticky": "달라붙는", "thick": "두꺼운", "throbbing": "박동하는", "slick": "매끄러운",
    "moist": "축축한", "quivering": "떨리는", "sodden": "흠뻑 젖은", "shivering": "전율하는",
    "shuddering": "몸서리치는", "convulsing": "경련하는", "undulating": "꿈틀거리는", "damp": "축축한",
    "bulbous": "불룩한", "gyrating": "회전하는", "bumpy": "울퉁불퉁한", "narrow": "좁은",
    "squishy": "말랑한", "rough": "거친", "ghostly": "유령 같은", "translucent": "반투명한",
    "jerking": "삐걱거리는", "jolting": "충격적인", "rusted": "녹슨", "wired": "배선이 드러난",
    "stainless": "스테인리스", "strange-flowering": "기괴하게 꽃 핀", "jagged": "들쭉날쭉한", "burnt": "타버린",
    "witchblooming": "마녀의 꽃이 핀", "crumbling": "부서져 가는", "glowing": "발광하는", "spined": "가시 박힌",
    "leaking": "액체가 흐르는", "desiccated": "메마른", "wilting": "시들어가는", "stunted": "발육 부진인",
    "blooming": "꽃망울 터진", "blossoming": "만개한", "cloudy": "흐릿한", "climbing": "휘감기는",
    "ethereal": "천상의", "flowering": "꽃이 핀", "grassy": "풀 같은", "incandescent": "타오르는",
    "iridescent": "무지갯빛", "labelled": "각인된", "leafy": "잎이 무성한", "manic": "광기 어린",
    "mossy": "이끼 낀", "pistil": "암술 모양의", "plated": "도금된", "sapling": "어린 나무 같은",
    "searing": "화끈거리는", "shiny": "반짝이는", "sparking": "불꽃 튀는",
    "thorny": "가시 돋친", "twitching": "씰룩거리는", "wooden": "나무 재질의",
    "twisting": "뒤틀린", "slimy": "미끈한", "chittering": "딸깍거리는", "slippery": "미끄러운",
    "darting": "날쌘", "mesmerising": "매혹적인", "big": "커다란", "small": "작은",
    "colourful": "알록달록한", "dull": "칙칙한", "jittering": "경련하는",
    "pulsating": "맥동하는", "wide": "넓적한", "thin": "가느다란",
    "buzzing": "윙윙거리는", "glistening": "번들거리는"
};
window.KR.getTentacleDescKr = function(word) {
    return window.KR.tentacleDescDict[String(word).toLowerCase()] || word;
};

window.KR.getCreatureTypeKr = function(type) {
    let _key = String(type).toLowerCase();
    let _giantPrefix = "";
    if (_key.startsWith("giant ")) {
        _giantPrefix = "거대 ";
        _key = _key.slice(6);
    }
    let _palePrefix = "";
    if (_key.startsWith("pale ")) {
        _palePrefix = "창백한 ";
        _key = _key.slice(5);
    }
    switch (_key) {
        /* 촉수류 */
        case "tentacle": return _giantPrefix + _palePrefix + "촉수";
        case "vine": return _giantPrefix + _palePrefix + "덩굴";
        case "root": return _giantPrefix + _palePrefix + "뿌리";
        case "shoot": return _giantPrefix + _palePrefix + "새순";
        case "tendril": return _giantPrefix + _palePrefix + "덩굴손";
        case "metal": return _giantPrefix + _palePrefix + "금속 촉수";
        /* 임신/기생체류 */
        case "slime": return _giantPrefix + _palePrefix + "슬라임";
        case "worm": return _giantPrefix + _palePrefix + "벌레";
        case "lurker": return _giantPrefix + _palePrefix + "럴커";
        case "eel": return _giantPrefix + _palePrefix + "장어";
        case "snake": return _giantPrefix + _palePrefix + "뱀";
        case "urchin": return _giantPrefix + _palePrefix + "성게";
        case "parasite": return _giantPrefix + _palePrefix + "기생충";
        /* struggle 조우 생물류 */
        case "bee": return _giantPrefix + _palePrefix + "벌";
        case "wasp": return _giantPrefix + _palePrefix + "말벌";
        case "slug": return _giantPrefix + _palePrefix + "민달팽이";
        case "squid": return _giantPrefix + _palePrefix + "오징어";
        case "fish": return _giantPrefix + _palePrefix + "물고기";
        case "spider": return _giantPrefix + _palePrefix + "거미";
        case "maggot": return _giantPrefix + _palePrefix + "구더기";
        /* vore 조우 생물류 */
        case "frog": return _giantPrefix + _palePrefix + "개구리";
        case "oyster": return _giantPrefix + _palePrefix + "굴";
        case "whale": return _giantPrefix + _palePrefix + "고래";
        default: return _giantPrefix + _palePrefix + window.KR.getBeastTypeKr(_key); /* getBeastTypeKr의 종족 사전 재사용 (그윌란 샘플 부탁 등에서 쓰이는 human/dog/cat 등 포함) */
    }
};

window.KR.getNpcRoleKr = function(role) {
    var map = {
        manager: "매니저", scientist: "과학자", initiate: "수련자", cultist: "광신도",
        islander: "섬 주민", "old islander": "늙은 섬 주민", sleeper: "잠든 사람",
        repairman: "수리공", repairwoman: "수리공", employee: "직원", boy: "소년", girl: "소녀",
        waiter: "종업원", waitress: "종업원", guardsman: "경비원", guardswoman: "경비원",
        guard: "경비원", captain: "대장", creature: "생물", abomination: "흉물",
        dancer: "댄서", cameraman: "촬영기사", camerawoman: "촬영기사", thug: "불량배",
        fanboy: "광팬", fangirl: "광팬",
        nurse: "간호사", pirate: "해적", inmate: "수감자", janitor: "청소부"
    };
    return map[role] || role;
};

window.KR.getBeastTypeKr = function(type) {
    /* 종족 이름의 성별 접미사(boy/girl)를 분리해 "종족+소년/소녀"로 조립 (예외 케이스 먼저 처리). */
    switch (type) {
        case "cowgirl": return "젖소소녀";
        case "horned man": return "뿔 달린 남자";
        case "horned woman": return "뿔 달린 여자";
    }

    var _suffix = "";
    var _key = type;
    if (/girl$/.test(type)) {
        _suffix = "소녀";
        _key = type.slice(0, -4);
    } else if (/boy$/.test(type)) {
        _suffix = "소년";
        _key = type.slice(0, -3);
    }

    var _base;
    switch (_key) {
        case "human": _base = "인간"; break;
        case "plant": _base = "식물"; break;
        case "dog": _base = "개"; break;
        case "cat": _base = "고양이"; break;
        case "pig": _base = "돼지"; break;
        case "bull": _base = "황소"; break;
        case "wolf": _base = "늑대"; break;
        case "dolphin": _base = "돌고래"; break;
        case "lizard": _base = "도마뱀"; break;
        case "bear": _base = "곰"; break;
        case "boar": _base = "멧돼지"; break;
        case "creature": _base = "생물"; break;
        case "horse": _base = "말"; break;
        case "centaur": _base = "켄타우로스"; break;
        case "fox": _base = "여우"; break;
        case "hawk": _base = "매"; break;
        case "harpy": _base = "하피"; break;
        case "cow": _base = "젖소"; break;
        case "spider": _base = "거미"; break;
        case "snake": _base = "뱀"; break;
        case "angel": _base = "천사"; break;
        case "fallen angel": _base = "타락 천사"; break;
        case "demon": _base = "악마"; break;
        case "bird": _base = "하피"; break;
        default: return type;
    }
    return _base + _suffix;
};

/* 계절(Time.season) 한글 번역. */
window.KR.getSeasonKr = function(season) {
    switch (season) {
        case "spring": return "봄";
        case "summer": return "여름";
        case "autumn": return "가을";
        case "winter": return "겨울";
        default: return season;
    }
};

/* 강수 형태(Weather.precipitation) 한글 번역. */
window.KR.getWeatherKr = function(precipitation) {
    switch (precipitation) {
        case "rain": return "비";
        case "snow": return "눈";
        default: return precipitation;
    }
};

/* 사육장(수조/연못/축사) 이름(container.home/lake/farm.name) 한글 번역. containers.twee의 containersLink 위젯 등에서 사용. */
window.KR.getContainerNameKr = function(name) {
    switch (name) {
        case "Tiny Fish Tank": return "아주 작은 어항";
        case "Small Fish Tank": return "작은 어항";
        case "Fish Tank": return "어항";
        case "Large Fish Tank": return "큰 어항";
        case "Huge Fish Tank": return "거대한 어항";
        case "pond": return "연못";
        case "Parasite Barn": return "기생충 축사";
        default: return String(name).toLowerCase();
    }
};

/* 수조 장식(container.home.decorations) 한글 번역. */
window.KR.getContainerDecoKr = function(deco) {
    switch (deco) {
        case "Standard Decorations": return "일반 장식";
        case "Exotic Decorations": return "이국적인 장식";
        default: return deco ? String(deco).toLowerCase() : deco;
    }
};

/* 자동 급식기 이름(container.home.feederName) 한글 번역. */
window.KR.getFeederNameKr = function(name) {
    switch (name) {
        case "Small Automatic Feeder": return "작은 자동 급식기";
        case "Automatic Feeder": return "자동 급식기";
        case "Large Automatic Feeder": return "큰 자동 급식기";
        default: return name ? String(name).toLowerCase() : name;
    }
};

/* 의상 슬롯(upper/lower/genitals 등) 한글 번역. wardrobes.twee, canvasmodel-example.twee, loc-shop/widgets.twee 등에서 사용. */
window.KR.getClothingSlotKr = function(slot) {
    var map = {
        upper: "상의", over_upper: "외투", genitals: "성기", lower: "하의",
        over_lower: "하의 겉옷", under_lower: "속옷 하의", under_upper: "속옷 상의",
        hands: "장갑", handheld: "휴대품", head: "머리", over_head: "모자",
        face: "얼굴", neck: "목", legs: "다리", feet: "신발"
    };
    return map[slot] || slot;
};

/* 체액 종류(semen/goo/nectar) 한글 번역. widgets.twee 등에서 사용. */
window.KR.getFluidKr = function(stuff) {
    var map = { semen: "정액", goo: "점액", nectar: "넥타르" };
    return map[stuff] || stuff;
};

/* 가슴 사이즈(setup.breastsizes) 한글 번역. 저장값(breastdesc/breastsdesc 등)은 영문 원본을 유지하고, 화면에 표시할 때만 이 함수로 번역한다. */
window.KR.getBreastSizeKr = function(size) {
    if (!size) return size;
    if (size === "nipple" || size === "nipples") return "유두";

    var suffix = "";
    if (size.endsWith(" breasts")) {
        suffix = " 가슴";
        size = size.slice(0, -8);
    } else if (size.endsWith(" breast")) {
        suffix = " 가슴";
        size = size.slice(0, -7);
    }

    switch (size) {
        case "budding": return "아주 작은" + suffix;
        case "tiny": return "작은" + suffix;
        case "small": return "아담한" + suffix;
        case "pert": return "봉긋한" + suffix;
        case "modest": return "탱탱한" + suffix;
        case "full": return "풍만한" + suffix;
        case "large": return "큰" + suffix;
        case "ample": return "커다란" + suffix;
        case "massive": return "큼지막한" + suffix;
        case "huge": return "거대한" + suffix;
        case "gigantic": return "엄청난" + suffix;
        case "enormous": return "어마어마한" + suffix;
        default: return size + suffix;
    }
};

window.KR.getPenisDescKr = function(desc) {
    if (!desc) return desc;

    var dict = {
        "dildo": "딜도",
        "beaded": "구슬 달린",
        "studded": "징 박힌",
        "fist": "주먹",
        "knotted": "혹 달린",
        "spiked": "가시 달린",
        "penis": "자지",
        "cock": "좆",
        "strange": "기묘한",
        "floppy": "흐물흐물한",
        "transparent": "투명한",
        "sparkly": "반짝이는",
        "equine": "말",
        "avian": "새",
        "bovine": "소",
        "arachnid": "거미형",
        "serpent": "뱀",
        "horse": "말",
        "dolphin": "돌고래",
        "tentacle": "촉수",
        "thick": "두꺼운",
        "big": "큰",
        "veiny": "핏줄이 선명한",
        "meaty": "두툼한",
        "massive": "묵직한",
        "immense": "어마어마한",
        "gigantic": "초거대한",
        "little": "작은",
        "pathetic": "초라한",
        "micro": "실같은",
        "mini": "아주 작은",
        "tiny": "조그만",
        "small": "작은",
        "normal": "보통",
        "large": "큰",
        "enormous": "거대한",
        "hefty": "육중한",
        "huge": "커다란",
        "humongous": "엄청난",
        "black": "검은색",
        "red": "빨간색",
        "pink": "분홍색",
        "purple": "보라색",
        "fleshy": "살구색",
        "blue": "파란색",
        "green": "초록색",
        "white": "흰색",
        "yellow": "노란색",
        "tan": "황갈색",
        "brown": "갈색",
        "grey": "회색",
        "orange": "주황색",
        "violet": "보라색",
        /* 이름 있는 NPC의 페니스 밴드("large dark red strap-on cock")와 선물용 생성기가 쓰는 색 수식어 */
        "dark": "진한",
        "light": "연한",
        "soft": "연한",
        "pale": "옅은",
        "deep": "짙은",
        "bright": "밝은",
        "custom": "맞춤"
    };

    if (dict[desc]) return dict[desc];

    /* generateNewStrapon()의 "strap-on {shape}" 조합은 어순이 깨지므로, 뒤쪽 형태를 번역 후 "페니스 밴드"를 맨 뒤로 재배치. */
    var strapOnIndex = desc.indexOf("strap-on");
    if (strapOnIndex !== -1) {
        var translateWords = function(text) {
            return text.split(" ").filter(Boolean)
                /* "cock"/"penis"는 뒤에 붙는 "페니스 밴드"와 의미가 겹쳐서 "돌고래 좆 페니스 밴드"처럼 중복되므로 출력에서는 뺀다. */
                .filter(function(word) { return word !== "cock" && word !== "penis"; })
                .map(function(word) {
                    return dict[word] || word;
                }).join(" ");
        };
        var before = translateWords(desc.slice(0, strapOnIndex));
        var shape = translateWords(desc.slice(strapOnIndex + "strap-on".length));
        return [before, shape, "페니스 밴드"].filter(Boolean).join(" ");
    }

    var translated = desc.split(" ").map(function(word) {
        return dict[word] || word;
    }).join(" ");
    
    return translated;
};

/* 신체 부위 한글 번역. caption.twee/cheats.twee 등에서 사용. left_X/upper_X 등은 방향+부위로 조립(팔다리류·등은 예외 처리). */
window.KR.getBodypartKr = function(key) {
    if (key) {
        var m = String(key).match(/^(left|right|upper|lower)[\s_-]?(.+)$/i);
        if (m) {
            var side = m[1].toLowerCase();
            var part = m[2].toLowerCase();

            /* 팔/손/발/다리: "왼팔", "오른손"처럼 붙여쓰기 */
            var fusedParts = { "arm": "팔", "hand": "손", "foot": "발", "feet": "발" };
            if ((side === "left" || side === "right") && fusedParts[part]) {
                return (side === "left" ? "왼" : "오른") + fusedParts[part];
            }

            /* 등: "등 위쪽"/"등 아래쪽"처럼 부위가 먼저, 방향이 나중 */
            if (part === "back" && (side === "upper" || side === "lower")) {
                return "등 " + (side === "upper" ? "위쪽" : "아래쪽");
            }

            /* 나머지는 "왼쪽/오른쪽/위쪽/아래쪽 + 기본 부위명" 조립 */
            var baseName = window.KR.getBodypartKr(part);
            if (baseName && baseName !== part) {
                var sideWord = { "left": "왼쪽", "right": "오른쪽", "upper": "위쪽", "lower": "아래쪽" }[side];
                return sideWord + " " + baseName;
            }
        }
    }
    switch (key) {
        case "pubic": return "사타구니";
        case "bottom": return "엉덩이";
        case "vaginaoutside": return "음순";
        case "labia": return "음순";
        case "vagina": return "보지";
        case "penis": return "자지";
        case "anus": return "항문";
        case "mouth": return "입";
        case "nipples": return "유두";
        case "clit": return "클리토리스";
        case "neck": return "목";
        case "face": return "얼굴";
        case "hair": return "머리";
        case "thigh": case "thighs": return "허벅지";
        case "leg": return "다리";
        case "back": return "등";
        case "forehead": return "이마";
        case "cheek": return "뺨";
        case "shoulder": return "어깨";
        case "tummy": return "배";
        case "chest": return "가슴";
        case "feet": return "발";
        case "ear": return "귀";
        default: return key ? String(key).replace(/_/g, " ") : key;
    }
};

/* NPC가 손에 든 필기구/최면 도구/섹스 토이(.lefttool/.righttool, $spankobject, $sydney_toy) 한글 번역. 저장값은 영문 원본을 유지하고, 화면 표시 시점에만 이 함수로 번역한다. 매칭 안 되는 값은 원본 그대로 반환. */
window.KR.getToolKr = function(tool) {
    switch (tool) {
        case "pen": return "펜";
        case "marker": return "마카";
        case "mud": return "진흙";
        case "lipstick": return "립스틱";
        case "bundle of herbs": return "허브 다발";
        case "pendant": return "펜던트";
        case "jasper pendant": return "벽옥 펜던트";
        case "light": return "빛";
        case "dildo": return "딜도";
        case "riding crop": return "승마 채찍";
        case "length of anal beads": return "애널 비즈";
        case "flog": return "채찍";
        case "vibrator": return "바이브레이터";
        case "bullet vibe": return "불릿 바이브";
        case "stroker": return "오나홀";
        case "paddle": return "패들";
        default: return (window.KR.dict && Object.prototype.hasOwnProperty.call(window.KR.dict, tool)) ? window.KR.dict[tool] : tool;
    }
};

/* NPC 정조구($NPCList[n].chastity.penis/vagina/anus, npc-generation.twee에서 영문으로 저장) 한글 표시용. 저장값은 영문 유지, 출력 시점에만 거친다. 매칭 안 되는 값은 원본 그대로 반환. */
window.KR.getChastityKr = function(name) {
    switch (name) {
        case "chastity belt": return "정조대";
        case "chastity cage": return "정조 케이지";
        case "anal shield": return "항문 보호대";
        default: return name;
    }
};

/*
 * 옷장 이름($wardrobes.*.name, update-clothes.js에서 영문으로 저장) 한글 표시용. 저장값은 영문 유지,
 * 출력 시점에만 getWardrobeNameKr로 감싼다. 매칭 안 되는 값은 원본 그대로 반환.
 */
window.KR.wardrobeNameDict = {
    "Beach changing room": "해변 탈의실",
    "Eden's Cabin": "에덴의 오두막",
    "Asylum": "정신병원",
    "Alex's Farm": "알렉스의 농장",
    "Strip Club": "스트립 클럽",
    "Brothel": "창관",
    "Schools boy's locker": "학교 남자 라커",
    "Schools girl's locker": "학교 여자 라커",
    "Prison locker": "교도소 라커",
    "Mansion Wardrobe": "저택 옷장",
    "Temple": "신전",
    "Pirate Ship": "해적선",
    "Office agency changing room": "사무소 탈의실",
    "Great Hawk's Tower": "거대 매의 탑",
};
window.KR.getWardrobeNameKr = function(name) {
    return window.KR.wardrobeNameDict[name] || name;
};

/* NPC 체형/인상착의 한글 번역(표시 시점에만). 구문 전체 일치를 먼저 찾고, 없으면 단어 단위로 번역. */
window.KR.getDescriptionKr = function(text) {
    if (!text) return text;
    if (window.KR.personNameDict[text]) return window.KR.personNameDict[text]; /* 몹/캐릭터 이름이 fullDescription에 복사된 경우 대응 */
    var dict = {
        "slight": "가냘픈", "lithe": "유연한", "lean": "마른", "thin": "마른",
        "slender": "호리호리한", "lissome": "나긋나긋한", "slim": "날씬한", "taut": "탄탄한",
        "graceful": "우아한", "trim": "단정한", "mousy": "수수한", "cute": "귀여운",
        "fit": "건강한", "petite": "자그마한", "toned": "탄탄한", "shapely": "굴곡진",
        "robust": "건장한", "plump": "통통한", "wide-eyed": "순진해 보이는", "vulgar": "천박한",
        "chubby": "포동포동한", "heavyset": "덩치 큰", "minor demon": "하급 악마",
        "brutish": "거친", "muscular": "근육질의", "curvy": "곡선적인", "plush": "풍만한",
        "voluptuous": "육감적인", "lush": "요염한", "demon": "악마", "lanky": "길쭉한",
        "bulky": "덩치 큰", "broad": "넓적한", "rugged": "거친", "burly": "우락부락한",
        "large": "큰", "fat": "살찐", "enormous": "거대한", "girthy": "두꺼운",
        "huge": "커다란", "mighty": "힘센", "hefty": "육중한", "colossal": "엄청난",
        "humongous": "어마어마한", "bottlenose": "병코", "scaly": "비늘 덮인",
        "brown": "갈색", "hairy": "털북숭이", "strange": "기묘한", "fierce": "사나운",
        "slimy": "점액질의",
        "abomination": "흉물", "anxious": "불안한", "arrogant": "오만한",
        "cameraman": "카메라맨", "camerawoman": "카메라우먼", "captain": "대장",
        "creature": "생물체", "curious": "호기심 많은", "dancer": "댄서",
        "employee": "직원", "fanboy": "팬보이", "fangirl": "팬걸",
        "guard": "경비", "guardsman": "경비병", "guardswoman": "여성 경비병",
        "hacker": "해커", "imprisoned": "감금된", "inmate": "수감자",
        "islander": "섬사람", "janitor": "관리인", "long-haired": "긴 머리의",
        "methodical": "체계적인", "nurse": "간호사", "old": "늙은",
        "popular": "인기 많은", "punished": "처벌받은", "relaxed": "느긋한",
        "repairman": "수리공", "repairwoman": "여성 수리공", "scarred": "흉터 있는",
        "scientist": "과학자", "shifty": "수상쩍은", "sleeper": "잠든 사람",
        "starstruck": "황홀해하는", "thug": "깡패", "veteran": "베테랑",
        "waiter": "웨이터", "waitress": "웨이트리스",
        "stern-looking": "인상이 험악한",
        "man": "남자", "woman": "여자", "boy": "소년", "girl": "소녀", "plant": "식물",
    };
    if (dict[text]) return dict[text];
    /* 공백으로 나눠서 아는 단어만 번역 (예: "large " + "dog" 같은 조합) */
    var translated = text.split(" ").map(function(word) {
        if (dict[word]) return dict[word];
        if (window.KR.tentacleDescDict[word]) return window.KR.tentacleDescDict[word];
        var _creatureKr = window.KR.getCreatureTypeKr(word);
        if (_creatureKr !== word) return _creatureKr; /* 촉수 종류(root/shoot/vine 등) 대응 */
        return word;
    }).join(" ");
    return translated;
};

/* 사람 이름(랜덤 몹 이름 + 네임드 스토리 캐릭터 이름) 통합 사전. 아래 gatPersonNameDictKR가 이 사전을 조회한다. */
window.KR.personNameDict = {
    /* 랜덤 몹 이름 (NPC_names_m/NPC_names_f) */
    "Adam": "아담", "Andrew": "앤드류", "Archie": "아치", "Arlo": "알로",
    "Arthur": "아서", "Austin": "오스틴", "Ben": "벤", "Brian": "브라이언",
    "Christopher": "크리스토퍼", "Connor": "코너", "Daniel": "대니얼",
    "David": "데이비드", "Eric": "에릭", "Ethan": "이선", "Finlay": "핀레이",
    "Freddie": "프레디", "George": "조지", "Harris": "해리스", "Harry": "해리",
    "Ian": "이안", "Jack": "잭", "Jacob": "제이컵", "Jake": "제이크",
    "James": "제임스", "Jamie": "제이미", "Jason": "제이슨", "Jeffrey": "제프리",
    "Joe": "조", "John": "존", "Joseph": "조셉", "Joshua": "조슈아",
    "Kevin": "케빈", "Kyle": "카일", "Leo": "레오", "Louis": "루이스",
    "Luca": "루카", "Mark": "마크", "Matthew": "매튜", "Michael": "마이클",
    "Nicholas": "니콜라스", "Noah": "노아", "Oliver": "올리버", "Oscar": "오스카",
    "Patrick": "패트릭", "Paul": "폴", "Richard": "리처드", "Robert": "로버트",
    "Rory": "로리", "Ryan": "라이언", "Stephen": "스티븐", "Theo": "테오",
    "Theodore": "테오도어", "Thomas": "토머스", "Tyler": "타일러",
    "William": "윌리엄", "Zach": "재크", "Amanda": "아만다", "Amelia": "아멜리아",
    "Amy": "에이미", "Angela": "앤절라", "Ashley": "애슐리", "Ava": "에이바",
    "Bonnie": "보니", "Brittany": "브리트니", "Charlotte": "샬럿",
    "Christina": "크리스티나", "Claire": "클레어", "Deborah": "데보라",
    "Diane": "다이앤", "Elizabeth": "엘리자베스", "Ella": "엘라", "Elsie": "엘시",
    "Emily": "에밀리", "Emma": "에마", "Florence": "플로렌스", "Freya": "프레야",
    "Gemma": "젬마", "Grace": "그레이스", "Heather": "헤더", "Helen": "헬렌",
    "Isla": "아일라", "Ivy": "아이비", "Jacqueline": "재클린", "Jane": "제인",
    "Jennifer": "제니퍼", "Jessica": "제시카", "Julie": "줄리", "Karen": "캐런",
    "Katie": "케이티", "Kim": "킴", "Laura": "로라", "Lily": "릴리",
    "Lisa": "리사", "Lottie": "로티", "Megan": "메건", "Melissa": "멜리사",
    "Mia": "미아", "Michelle": "미셸", "Millie": "밀리", "Nicola": "니콜라",
    "Nicole": "니콜", "Olivia": "올리비아", "Poppy": "포피", "Rachel": "레이철",
    "Rebecca": "레베카", "Samantha": "사만다", "Sarah": "세라", "Sharon": "섀런",
    "Sophia": "소피아", "Stephanie": "스테파니", "Susan": "수잔",
    "Victoria": "빅토리아",
    /* 네임드 스토리 캐릭터 (setup.NPCNameList) */
    "Avery": "에이버리", "Bailey": "베일리", "Briar": "브라이어",
    "Charlie": "찰리", "Darryl": "데릴", "Doren": "도렌", "Eden": "에덴",
    "Gwylan": "그윌란", "Harper": "하퍼", "Jordan": "조던", "Kylar": "카일라",
    "Landry": "랜드리", "Leighton": "레이튼", "Mason": "메이슨",
    "the brown fox": "갈색 여우",
    "Morgan": "모건", "River": "리버", "Robin": "로빈", "Sam": "샘",
    "Sirris": "시리스", "Whitney": "휘트니", "Winter": "윈터",
    "Black Wolf": "검은 늑대", "Niki": "니키", "Quinn": "퀸", "Remy": "레미",
    "Alex": "알렉스", "Great Hawk": "거대 매", "Wren": "렌", "Sydney": "시드니",
    "Ivory Wraith": "상아의 망령", "Zephyr": "제퍼", "Night Monster": "밤의 괴물",
    "Cass": "캐스", "Taylor": "테일러", "Sterling": "스털링",
    "Brutus": "브루투스", "Raul": "라울", "Mr Pinch": "핀치 씨", "Ms Pinch": "핀치 양", "Nona": "노나", "the witch": "마녀",
    "pale figure": "창백한 형체", "Harper's serum": "하퍼의 혈청", "anonymous donor": "익명의 기증자",
};

/* 사람/몹 이름 통합 조회 함수. personNameDict에서 못 찾으면 getDescriptionKr (합성 묘사구 분해 번역)로 재조회하고, 그것마저 못 찾으면 원문을 그대로 반환한다. */
window.KR.gatPersonNameDictKR = function(name) {
    if (window.KR.personNameDict[name]) return window.KR.personNameDict[name];
    var _desc = window.KR.getDescriptionKr(name);
    if (_desc !== name) return _desc; /* getDescriptionKr 쪽에서 찾은 경우 */
    return name;
};
/* 일반 NPC 직함/별칭(orphan, businessperson 등) 한글 번역. 저장값 자체는 영어 원본을 유지하고, 화면에 표시할 때만 이 함수로 번역한다. */
window.KR.getNpcTitleKr = function(title) {
    switch (title) {
        case "businessperson": return "사업가";
        case "caretaker": return "보호자";
        case "brothel owner": return "창관 주인";
        case "dance coach": return "댄스 코치";
        case "club owner": return "클럽 주인";
        case "English teacher": return "영어 교사";
        case "hunter": return "사냥꾼";
        case "shopkeeper": return "상점 주인";
        case "doctor": return "의사";
        case "pious": return "신앙인";
        case "loner": return "외톨이";
        case "criminal": return "범죄자";
        case "headteacher": return "교장";
        case "swimming teacher": return "수영 교사";
        case "sewer dweller": return "하수도 거주자";
        case "maths teacher": return "수학 교사";
        case "orphan": return "고아";
        case "fallen": return "타락한";
        case "cafe owner": return "카페 주인";
        case "science teacher": return "과학 교사";
        case "bully": return "불량배";
        case "history teacher": return "역사 교사";
        case "alpha": return "우두머리";
        case "photographer": return "사진작가";
        case "mayor": return "시장";
        case "farmer": return "농장주";
        case "farmhand": return "농장 일꾼";
        case "terror": return "공포의 존재";
        case "smuggler": return "밀수꾼";
        case "faithful": return "신실한";
        case "reflection": return "거울상";
        case "pirate": return "해적";
        case "horror": return "끔찍한 존재";
        case "curious": return "호기심 많은";
        case "scarred": return "상처입은";
        case "guard": return "경비원";
        case "manager": return "매니저";
        case "cultist": return "신도";
        case "initiate": return "입문자";
        default: return window.KR.getDescriptionKr(title); /* getDescriptionKr도 못 찾으면 원문 그대로 반환 */
    }
};

window.KR.getWeatherStateKr = function(state) {
    switch (state) {
        case "clear": return "맑음";
        case "lightClouds": return "약한 흐림";
        case "heavyClouds": return "짙은 흐림";
        case "lightPrecipitation": return "약한 강수";
        case "heavyPrecipitation": return "강한 강수";
        case "storm": return "폭풍";
        case "thunderstorm": return "뇌우";
        case "bloodMoon": return "붉은 달";
        default: return state;
    }
};

/* NPC 대명사(.pronouns.*) 한글 번역. 저장값은 영문 유지, 출력 시점에만 getPronounKr(field, 값)로 감싼다. */
window.KR.pronounDict = {
    he:      { "he": "그", "she": "그녀", "it": "그것", "one": "누군가", "they": "그들" },
    his:     { "his": "그의", "her": "그녀의", "its": "그것의", "the": "그", "their": "그들의" },
    hers:    { "his": "그의 것", "hers": "그녀의 것", "its": "그것의 것", "theirs": "그들의 것" },
    him:     { "him": "그", "her": "그녀", "it": "그것", "them": "그들" },
    himself: { "himself": "자기 자신", "herself": "자기 자신", "itself": "자기 자신", "themself": "자기 자신", "themselves": "자기들 자신" },
    man:     { "man": "남자", "woman": "여자" },
    boy:     { "boy": "소년", "girl": "소녀", "k": "아이" },
    men:     { "men": "남자들", "women": "여자들" }
};

window.KR.getPronounKr = function(field, word) {
    var table = window.KR.pronounDict[field];
    if (!table) return word;
    return table[word] || word;
};

/* 상점/부엌 등에서 "사과 5개", "오렌지 주스 7잔"처럼 [명사] [숫자][단위] 형태로 표시하기 위한 헬퍼. foodstuff.js 각 항목의 counter 필드(개/병/마리/그릇 등)를 사용한다. */
window.KR.getFoodstuffCountKr = function(foodstuffKey, amount) {
    var food = setup.foodstuff[foodstuffKey];
    if (!food) return String(amount) + " " + foodstuffKey;
    return food.name + " " + amount + (food.counter || "개");
};

/* 문신/낙서(bodywriting) 문구 한글 번역. 저장된 writingKr 스냅샷을 믿지 않고, 항상 영문 원문(writing)으로 setup.bodywriting을 다시 조회해 최신 번역을 반환한다. */
window.KR.getBodywritingKr = function(writing) {
    if (!writing) return writing;
    if (typeof setup === "undefined" || !setup.bodywriting) return writing;
    var entry = Object.values(setup.bodywriting).find(function (e) { return e.writing === writing; });
    return entry ? entry.writingKr : writing;
};

