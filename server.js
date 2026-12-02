const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server,{connectionStateRecovery:{maxDisconnectionDuration:120000,skipMiddlewares:false}});
const crypto=require('crypto');
const PORT = process.env.PORT || 3000;
app.use(express.static("public"));

const QUESTION_BANK = [{"category":"한국 드라마","answer":"시크릿 가든","hint":"영혼이 바뀌는 두 남녀의 로맨스를 그린 드라마"},{"category":"한국 드라마","answer":"도깨비","hint":"불멸의 존재와 특별한 운명을 지닌 소녀의 이야기"},{"category":"한국 드라마","answer":"응답하라 1988","hint":"쌍문동 골목 이웃들의 우정과 가족 이야기"},{"category":"한국 드라마","answer":"별에서 온 그대","hint":"먼 곳에서 온 존재와 톱스타의 사랑 이야기"},{"category":"한국 드라마","answer":"태양의 후예","hint":"재난과 임무 현장에서 피어나는 사랑 이야기"},{"category":"한국 드라마","answer":"사랑의 불시착","hint":"뜻밖의 사고로 낯선 지역에 불시착한 인물의 로맨스"},{"category":"한국 드라마","answer":"이태원 클라쓰","hint":"작은 가게에서 시작해 큰 꿈에 도전하는 청춘 이야기"},{"category":"한국 드라마","answer":"오징어 게임","hint":"거액의 상금을 걸고 생존 경쟁을 벌이는 사람들"},{"category":"한국 드라마","answer":"더 글로리","hint":"학창 시절의 상처를 오랜 시간에 걸쳐 되갚는 이야기"},{"category":"한국 드라마","answer":"슬기로운 의사생활","hint":"병원에서 일하는 오랜 친구 다섯 명의 일상"},{"category":"한국 드라마","answer":"미스터 션샤인","hint":"격변기 조선을 배경으로 펼쳐지는 인물들의 이야기"},{"category":"한국 드라마","answer":"시그널","hint":"과거와 현재를 잇는 무전기로 사건을 해결하는 수사극"},{"category":"한국 드라마","answer":"킹덤","hint":"조선 시대를 배경으로 한 좀비 사극"},{"category":"한국 드라마","answer":"빈센조","hint":"이탈리아에서 돌아온 변호사가 펼치는 정의 구현"},{"category":"한국 드라마","answer":"갯마을 차차차","hint":"바닷가 마을에서 만난 치과의사와 만능 해결사의 로맨스"},{"category":"한국 드라마","answer":"눈물의 여왕","hint":"위기를 맞은 부부가 관계를 회복해 가는 이야기"},{"category":"한국 드라마","answer":"선재 업고 튀어","hint":"시간을 거슬러 사랑하는 사람을 구하려는 이야기"},{"category":"한국 드라마","answer":"재벌집 막내아들","hint":"재벌가의 막내로 다시 태어난 인물의 복수극"},{"category":"한국 드라마","answer":"이상한 변호사 우영우","hint":"독특한 시선으로 사건을 해결하는 신입 변호사 이야기"},{"category":"한국 드라마","answer":"나의 아저씨","hint":"삶의 무게를 견디는 두 사람이 서로를 이해하는 이야기"},{"category":"한국 드라마","answer":"호텔 델루나","hint":"특별한 손님들이 머무는 호텔을 운영하는 이야기"},{"category":"한국 드라마","answer":"펜트하우스","hint":"상류층의 욕망과 복수가 얽힌 이야기"},{"category":"한국 드라마","answer":"부부의 세계","hint":"완벽해 보이던 결혼 생활이 무너지는 이야기"},{"category":"한국 드라마","answer":"스카이 캐슬","hint":"명문대 입시를 둘러싼 가족들의 욕망과 경쟁"},{"category":"한국 드라마","answer":"킹더랜드","hint":"호텔을 배경으로 펼쳐지는 로맨틱 코미디"},{"category":"한국 드라마","answer":"무빙","hint":"초능력을 숨긴 아이들과 부모들의 이야기"},{"category":"한국 드라마","answer":"약한영웅","hint":"학교 폭력에 맞서는 조용한 모범생의 이야기"},{"category":"한국 드라마","answer":"정신병동에도 아침이 와요","hint":"정신건강의학과 병동에서 만나는 사람들의 이야기"},{"category":"해외 유명 영화","answer":"타이타닉","hint":"초호화 여객선의 침몰 사고를 배경으로 한 사랑 이야기"},{"category":"해외 유명 영화","answer":"아바타","hint":"푸른 피부의 종족이 사는 행성에서 벌어지는 모험"},{"category":"해외 유명 영화","answer":"겨울왕국","hint":"얼음 마법을 가진 공주와 동생의 모험"},{"category":"해외 유명 영화","answer":"인셉션","hint":"꿈속에 들어가 생각을 심는 작전을 다룬 영화"},{"category":"해외 유명 영화","answer":"인터스텔라","hint":"인류의 미래를 위해 우주로 떠나는 탐험"},{"category":"해외 유명 영화","answer":"해리 포터","hint":"마법 학교에 입학한 소년의 성장과 모험"},{"category":"해외 유명 영화","answer":"반지의 제왕","hint":"절대적인 힘을 지닌 물건을 파괴하려는 여정"},{"category":"해외 유명 영화","answer":"어벤져스","hint":"여러 영웅이 힘을 합쳐 지구를 지키는 이야기"},{"category":"해외 유명 영화","answer":"아이언맨","hint":"천재 발명가가 첨단 슈트를 입고 영웅이 되는 이야기"},{"category":"해외 유명 영화","answer":"쥬라기 공원","hint":"멸종한 거대 파충류를 되살린 테마파크의 위기"},{"category":"해외 유명 영화","answer":"포레스트 검프","hint":"한 남자의 인생을 통해 현대사의 장면을 돌아보는 영화"},{"category":"해외 유명 영화","answer":"쇼생크 탈출","hint":"억울하게 수감된 남자가 희망을 잃지 않는 이야기"},{"category":"해외 유명 영화","answer":"라라랜드","hint":"배우와 재즈 음악가의 사랑과 꿈을 그린 뮤지컬 영화"},{"category":"해외 유명 영화","answer":"기생충","hint":"두 가족의 만남으로 벌어지는 예측 불가한 사건"},{"category":"해외 유명 영화","answer":"매트릭스","hint":"현실이라고 믿었던 세계의 진실을 깨닫는 이야기"},{"category":"해외 유명 영화","answer":"센과 치히로의 행방불명","hint":"신비한 세계에 들어간 소녀가 가족을 구하려는 모험"},{"category":"해외 유명 영화","answer":"토이 스토리","hint":"사람이 없을 때 살아 움직이는 장난감들의 이야기"},{"category":"해외 유명 영화","answer":"코코","hint":"음악을 사랑하는 소년이 사후 세계를 여행하는 이야기"},{"category":"해외 유명 영화","answer":"업","hint":"풍선으로 집을 띄워 모험을 떠나는 노인의 이야기"},{"category":"해외 유명 영화","answer":"인사이드 아웃","hint":"한 아이의 마음속 감정들이 주인공인 애니메이션 영화"},{"category":"해외 유명 영화","answer":"스파이더맨","hint":"거미의 능력을 얻은 청년이 도시를 지키는 이야기"},{"category":"해외 유명 영화","answer":"탑건","hint":"전투기 조종사들의 훈련과 우정을 그린 영화"},{"category":"해외 유명 영화","answer":"글래디에이터","hint":"고대 로마를 배경으로 한 검투사의 복수극"},{"category":"해외 유명 영화","answer":"알라딘","hint":"마법 램프와 소원을 들어주는 요정이 등장하는 모험"},{"category":"해외 유명 영화","answer":"미녀와 야수","hint":"저주에 걸린 성에서 시작되는 사랑 이야기"},{"category":"해외 유명 영화","answer":"악마는 프라다를 입는다","hint":"패션 잡지사에 입사한 신입 직원의 성장 이야기"},{"category":"해외 유명 영화","answer":"보헤미안 랩소디","hint":"전설적인 록 밴드의 음악과 삶을 다룬 영화"},{"category":"해외 유명 영화","answer":"위대한 쇼맨","hint":"대중을 사로잡는 공연을 만든 인물의 이야기"},{"category":"음식","answer":"김치찌개","hint":"잘 익은 발효 채소와 돼지고기 등을 넣어 끓인 국물 요리"},{"category":"음식","answer":"비빔밥","hint":"여러 나물과 밥을 양념장에 비벼 먹는 음식"},{"category":"음식","answer":"불고기","hint":"얇게 썬 고기를 달콤짭짤한 양념에 재워 구운 요리"},{"category":"음식","answer":"떡볶이","hint":"쫄깃한 떡을 매콤한 양념에 볶거나 끓인 길거리 음식"},{"category":"음식","answer":"김밥","hint":"밥과 여러 재료를 김으로 말아 썬 음식"},{"category":"음식","answer":"삼겹살","hint":"돼지고기의 특정 부위를 불판에 구워 먹는 요리"},{"category":"음식","answer":"냉면","hint":"차갑게 식힌 육수나 양념에 면을 말아 먹는 음식"},{"category":"음식","answer":"잡채","hint":"당면과 채소, 고기 등을 함께 볶아 만든 요리"},{"category":"음식","answer":"된장찌개","hint":"발효 콩 장과 채소를 넣고 끓인 한국식 찌개"},{"category":"음식","answer":"갈비찜","hint":"갈비를 간장 양념과 함께 부드럽게 오래 익힌 요리"},{"category":"음식","answer":"파스타","hint":"밀가루 반죽으로 만든 면을 소스와 곁들이는 이탈리아 음식"},{"category":"음식","answer":"피자","hint":"납작한 반죽 위에 소스와 치즈, 토핑을 올려 구운 음식"},{"category":"음식","answer":"햄버거","hint":"빵 사이에 패티와 채소 등을 넣어 먹는 음식"},{"category":"음식","answer":"초밥","hint":"식초로 간한 밥 위에 생선이나 재료를 올린 일본 음식"},{"category":"음식","answer":"라멘","hint":"진한 국물과 면, 고명을 함께 즐기는 일본식 면 요리"},{"category":"음식","answer":"마라탕","hint":"얼얼하고 매운 향신료 국물에 여러 재료를 넣어 끓인 음식"},{"category":"음식","answer":"탕수육","hint":"튀긴 고기에 새콤달콤한 소스를 곁들이는 중화요리"},{"category":"음식","answer":"짜장면","hint":"춘장으로 만든 소스를 면에 비벼 먹는 음식"},{"category":"음식","answer":"양념치킨","hint":"튀긴 닭에 달콤하거나 매콤한 양념을 입힌 음식"},{"category":"음식","answer":"프렌치토스트","hint":"달걀물을 입힌 빵을 팬에 구워 만드는 아침 메뉴"},{"category":"음식","answer":"팬케이크","hint":"밀가루 반죽을 둥글고 납작하게 부쳐 시럽과 먹는 음식"},{"category":"음식","answer":"크루아상","hint":"겹겹이 접은 반죽을 구워 만든 초승달 모양 빵"},{"category":"음식","answer":"티라미수","hint":"커피에 적신 시트와 크림을 층층이 쌓은 디저트"},{"category":"음식","answer":"마카롱","hint":"두 개의 머랭 쿠키 사이에 필링을 넣은 프랑스 디저트"},{"category":"음식","answer":"고르곤졸라 피자","hint":"푸른 곰팡이 치즈의 풍미가 특징인 이탈리아식 피자"},{"category":"음식","answer":"팟타이","hint":"쌀국수와 새우, 달걀 등을 볶아 만든 태국 음식"},{"category":"음식","answer":"쌀국수","hint":"향긋한 육수에 쌀로 만든 면을 넣어 먹는 베트남 음식"},{"category":"음식","answer":"에그타르트","hint":"달걀 커스터드 필링을 바삭한 페이스트리에 담아 구운 디저트"},{"category":"애니메이션","answer":"짱구는 못말려","hint":"엉뚱한 다섯 살 어린이와 가족의 일상을 그린 작품"},{"category":"애니메이션","answer":"명탐정 코난","hint":"작아진 고등학생 탐정이 사건을 해결하는 이야기"},{"category":"애니메이션","answer":"원피스","hint":"해적들이 전설의 보물을 찾아 바다를 누비는 모험"},{"category":"애니메이션","answer":"귀멸의 칼날","hint":"가족을 잃은 소년이 특별한 검술 조직에 들어가는 이야기"},{"category":"애니메이션","answer":"진격의 거인","hint":"거대한 존재로부터 인류를 지키려는 사람들의 이야기"},{"category":"애니메이션","answer":"나루토","hint":"마을 최고의 지도자를 꿈꾸는 닌자 소년의 성장"},{"category":"애니메이션","answer":"드래곤볼","hint":"신비한 구슬을 찾아 떠나는 무술 소년의 모험"},{"category":"애니메이션","answer":"포켓몬스터","hint":"몬스터를 모으고 훈련해 최고의 트레이너를 꿈꾸는 이야기"},{"category":"애니메이션","answer":"슬램덩크","hint":"농구를 통해 성장하는 고등학생들의 이야기"},{"category":"애니메이션","answer":"하이큐","hint":"배구를 사랑하는 소년들이 팀으로 성장하는 이야기"},{"category":"애니메이션","answer":"주술회전","hint":"저주와 싸우는 주술사들의 이야기"},{"category":"애니메이션","answer":"스파이 패밀리","hint":"각자의 비밀을 가진 사람들이 임시 가족이 되는 이야기"},{"category":"애니메이션","answer":"도라에몽","hint":"미래에서 온 로봇 고양이가 도구로 친구를 돕는 이야기"},{"category":"애니메이션","answer":"세일러문","hint":"달의 힘을 지닌 소녀들이 악에 맞서는 이야기"},{"category":"애니메이션","answer":"이웃집 토토로","hint":"시골로 이사 온 자매가 숲의 신비한 존재를 만나는 이야기"},{"category":"애니메이션","answer":"하울의 움직이는 성","hint":"마법사의 성에 들어간 소녀의 모험과 사랑"},{"category":"애니메이션","answer":"너의 이름은","hint":"서로 몸이 바뀌는 두 청소년의 인연을 그린 작품"},{"category":"애니메이션","answer":"날씨의 아이","hint":"날씨를 바꾸는 힘을 지닌 소녀와 소년의 이야기"},{"category":"애니메이션","answer":"센과 치히로의 행방불명","hint":"신들의 세계에 갇힌 소녀가 집으로 돌아가려는 이야기"},{"category":"애니메이션","answer":"모노노케 히메","hint":"숲의 신들과 인간의 갈등을 그린 작품"},{"category":"애니메이션","answer":"귀를 기울이면","hint":"책을 좋아하는 소녀가 꿈과 사랑을 찾아가는 이야기"},{"category":"애니메이션","answer":"카드캡터 체리","hint":"마법의 카드를 모으는 소녀의 모험"},{"category":"애니메이션","answer":"베이블레이드","hint":"팽이 대결을 통해 우정을 쌓는 선수들의 이야기"},{"category":"애니메이션","answer":"캐치 티니핑","hint":"작고 귀여운 요정들을 찾아 나서는 소녀의 이야기"},{"category":"애니메이션","answer":"안녕 자두야","hint":"가족과 친구 사이에서 벌어지는 어린이의 일상"},{"category":"애니메이션","answer":"검정고무신","hint":"옛날 서울을 배경으로 한 형제의 추억 이야기"},{"category":"애니메이션","answer":"아기공룡 둘리","hint":"서울의 한 가정에 얹혀살게 된 아기 공룡의 소동"},{"category":"애니메이션","answer":"명탐정 코난: 베이커가의 망령","hint":"가상현실 게임 속에서 펼쳐지는 탐정의 모험"},{"category":"한국 드라마","answer":"폭싹 속았수다","hint":"제주에서 시작되는 두 사람의 인생"},{"category":"한국 드라마","answer":"나의 해방일지","hint":"삼남매와 구씨의 일상"},{"category":"한국 드라마","answer":"슬기로운 감빵생활","hint":"교도소에 들어간 야구선수"},{"category":"한국 드라마","answer":"응답하라 1997","hint":"부산 출신 학생들의 추억"},{"category":"한국 드라마","answer":"응답하라 1994","hint":"신촌 하숙집 청춘들"},{"category":"한국 드라마","answer":"커피프린스 1호점","hint":"남장 직원과 카페 사장"},{"category":"한국 드라마","answer":"내 이름은 김삼순","hint":"파티시에의 로맨스"},{"category":"한국 드라마","answer":"꽃보다 남자","hint":"재벌가 학생들과 평범한 여고생"},{"category":"한국 드라마","answer":"궁중잔혹사 꽃들의 전쟁","hint":"인조 시대 후궁의 권력 다툼"},{"category":"한국 드라마","answer":"해를 품은 달","hint":"왕과 무녀의 사랑"},{"category":"한국 드라마","answer":"성균관 스캔들","hint":"남장 여성과 유생들"},{"category":"한국 드라마","answer":"구르미 그린 달빛","hint":"남장 내관과 왕세자"},{"category":"한국 드라마","answer":"옷소매 붉은 끝동","hint":"정조와 궁녀"},{"category":"한국 드라마","answer":"육룡이 나르샤","hint":"조선 건국 과정"},{"category":"한국 드라마","answer":"대장금","hint":"궁중 요리와 의술"},{"category":"한국 드라마","answer":"동백꽃 필 무렵","hint":"옹산에서 술집을 운영하는 여성"},{"category":"한국 드라마","answer":"쌈 마이웨이","hint":"격투기 선수와 아나운서 지망생"},{"category":"한국 드라마","answer":"김비서가 왜 그럴까","hint":"부회장과 퇴사를 선언한 직원"},{"category":"한국 드라마","answer":"사내맞선","hint":"친구 대신 소개팅에 나간 직원"},{"category":"한국 드라마","answer":"그 해 우리는","hint":"다큐멘터리로 재회한 옛 연인"},{"category":"한국 드라마","answer":"이번 생은 처음이라","hint":"집 문제로 계약 결혼한 남녀"},{"category":"한국 드라마","answer":"또 오해영","hint":"이름이 같은 두 여성"},{"category":"한국 드라마","answer":"뷰티 인사이드","hint":"주기적으로 외모가 바뀌는 배우"},{"category":"한국 드라마","answer":"힘쎈여자 도봉순","hint":"괴력을 타고난 여성"},{"category":"한국 드라마","answer":"역도요정 김복주","hint":"체육대학 선수들의 청춘"},{"category":"한국 드라마","answer":"낭만닥터 김사부","hint":"돌담병원 의료진"},{"category":"한국 드라마","answer":"닥터 차정숙","hint":"뒤늦게 전공의 생활을 시작한 주부"},{"category":"한국 드라마","answer":"굿파트너","hint":"이혼 전문 변호사들"},{"category":"한국 드라마","answer":"모범택시","hint":"억울한 피해자를 돕는 운송회사"},{"category":"한국 드라마","answer":"비밀의 숲","hint":"검사와 경찰의 수사"},{"category":"한국 드라마","answer":"악의 꽃","hint":"형사인 아내와 비밀을 가진 남편"},{"category":"한국 드라마","answer":"나쁜 엄마","hint":"사고로 어린아이처럼 변한 검사"},{"category":"한국 드라마","answer":"라이프 온 마스","hint":"1988년으로 이동한 형사"},{"category":"한국 드라마","answer":"마우스","hint":"신입 순경과 연쇄 사건"},{"category":"한국 드라마","answer":"보이스","hint":"소리를 단서로 긴급 사건 해결"},{"category":"한국 드라마","answer":"나쁜 녀석들","hint":"범죄자들과 수사하는 경찰"},{"category":"한국 드라마","answer":"소년심판","hint":"소년범 사건 담당 판사"},{"category":"한국 드라마","answer":"지금 우리 학교는","hint":"고등학교의 좀비 사태"},{"category":"한국 드라마","answer":"스위트홈","hint":"아파트 주민들이 괴물에 맞서는 이야기"},{"category":"한국 드라마","answer":"지옥에서 온 판사","hint":"악마가 법관의 몸에 들어가는 이야기"},{"category":"한국 드라마","answer":"마이 네임","hint":"아버지의 죽음을 추적하는 여성"},{"category":"한국 드라마","answer":"사랑한다고 말해줘","hint":"청각장애인 화가와 배우"},{"category":"한국 드라마","answer":"멜로가 체질","hint":"서른 살 친구들의 일과 사랑"},{"category":"한국 드라마","answer":"검색어를 입력하세요 WWW","hint":"포털 사이트 업계 여성들의 경쟁"},{"category":"한국 드라마","answer":"스타트업","hint":"창업을 꿈꾸는 청춘"},{"category":"한국 드라마","answer":"무인도의 디바","hint":"오랜 고립 끝에 가수를 꿈꾸는 여성"},{"category":"한국 드라마","answer":"웰컴투 삼달리","hint":"제주로 돌아온 사진작가"},{"category":"한국 드라마","answer":"닥터 슬럼프","hint":"위기를 맞은 두 의사의 재회"},{"category":"한국 드라마","answer":"정년이","hint":"여성 국극 배우를 꿈꾸는 소녀"},{"category":"한국 드라마","answer":"이토록 친밀한 배신자","hint":"프로파일러가 딸의 비밀을 추적"},{"category":"애니메이션","answer":"디지몬 어드벤처","hint":"디지털 세계로 떠난 아이들"},{"category":"애니메이션","answer":"신비아파트","hint":"귀신과 도깨비가 등장"},{"category":"애니메이션","answer":"뽀롱뽀롱 뽀로로","hint":"눈 덮인 마을의 펭귄"},{"category":"애니메이션","answer":"꼬마버스 타요","hint":"도시에서 일하는 파란색 자동차"},{"category":"애니메이션","answer":"로보카 폴리","hint":"변신하는 구조대 자동차들"},{"category":"애니메이션","answer":"마당을 나온 암탉","hint":"양계장을 벗어난 닭"},{"category":"애니메이션","answer":"마리 이야기","hint":"신비한 구슬과 소년의 추억"},{"category":"애니메이션","answer":"달빛천사","hint":"가수를 꿈꾸는 소녀와 사신들"},{"category":"애니메이션","answer":"피치피치핏치","hint":"노래로 싸우는 인어 공주들"},{"category":"애니메이션","answer":"꼬마마법사 레미","hint":"마법을 배우는 초등학생들"},{"category":"애니메이션","answer":"꿈빛 파티시엘","hint":"제과 학교에 입학한 소녀"},{"category":"애니메이션","answer":"슈가슈가룬","hint":"하트를 모으는 마녀 후보"},{"category":"애니메이션","answer":"캐릭캐릭 체인지","hint":"수호 알을 가진 초등학생"},{"category":"애니메이션","answer":"미소의 세상","hint":"독특한 표정의 유치원생과 가족"},{"category":"애니메이션","answer":"아따맘마","hint":"엄마와 두 자녀의 일상"},{"category":"애니메이션","answer":"개구리 중사 케로로","hint":"지구 침략을 꿈꾸는 외계 소대"},{"category":"애니메이션","answer":"닌자보이 란타로","hint":"닌자 학교 학생들의 소동"},{"category":"애니메이션","answer":"우주소년 아톰","hint":"인간의 마음을 지닌 로봇"},{"category":"애니메이션","answer":"은하철도 999","hint":"기계 몸을 꿈꾸는 소년의 여행"},{"category":"애니메이션","answer":"천공의 성 라퓨타","hint":"하늘에 떠 있는 고대 도시"},{"category":"애니메이션","answer":"마녀 배달부 키키","hint":"검은 고양이와 함께 독립하는 소녀"},{"category":"애니메이션","answer":"벼랑 위의 포뇨","hint":"인간이 되고 싶은 물고기 소녀"},{"category":"애니메이션","answer":"바람계곡의 나우시카","hint":"독성 숲과 거대 곤충"},{"category":"애니메이션","answer":"붉은 돼지","hint":"비행정을 조종하는 저주받은 조종사"},{"category":"애니메이션","answer":"마루 밑 아리에티","hint":"인간의 물건을 빌려 사는 작은 가족"},{"category":"애니메이션","answer":"추억의 마니","hint":"습지의 저택에서 만난 소녀"},{"category":"애니메이션","answer":"고양이의 보은","hint":"동물을 구한 여고생의 모험"},{"category":"애니메이션","answer":"스즈메의 문단속","hint":"재난을 막기 위해 문을 닫는 여행"},{"category":"애니메이션","answer":"목소리의 형태","hint":"과거의 괴롭힘을 반성하는 소년"},{"category":"애니메이션","answer":"시간을 달리는 소녀","hint":"과거로 돌아가는 능력을 얻은 학생"},{"category":"애니메이션","answer":"늑대아이","hint":"늑대 인간의 두 자녀를 키우는 어머니"},{"category":"애니메이션","answer":"썸머 워즈","hint":"가상 세계의 위기에 맞서는 대가족"},{"category":"애니메이션","answer":"체인소 맨","hint":"전기톱 악마와 계약한 소년"},{"category":"애니메이션","answer":"나의 히어로 아카데미아","hint":"초능력 학교에서 성장하는 소년"},{"category":"애니메이션","answer":"강철의 연금술사","hint":"잃어버린 몸을 되찾으려는 형제"},{"category":"애니메이션","answer":"헌터 헌터","hint":"아버지를 찾기 위해 시험에 도전하는 소년"},{"category":"애니메이션","answer":"데스노트","hint":"이름을 적으면 죽는 공책"},{"category":"애니메이션","answer":"블리치","hint":"사신의 힘을 얻은 고등학생"},{"category":"애니메이션","answer":"원펀맨","hint":"한 번의 주먹질로 적을 쓰러뜨리는 영웅"},{"category":"애니메이션","answer":"약속의 네버랜드","hint":"고아원의 비밀을 발견한 아이들"},{"category":"애니메이션","answer":"암살교실","hint":"초인적인 능력의 선생님과 학생들"},{"category":"애니메이션","answer":"닥터 스톤","hint":"석화된 인류를 과학으로 되살리는 소년"},{"category":"애니메이션","answer":"블루 록","hint":"최고의 스트라이커 육성 프로젝트"},{"category":"애니메이션","answer":"쿠로코의 농구","hint":"존재감이 희미한 선수와 운동부"},{"category":"애니메이션","answer":"이누야샤","hint":"전국시대로 이동한 소녀와 반요"},{"category":"애니메이션","answer":"유희왕","hint":"카드 대결과 고대 이집트의 비밀"},{"category":"애니메이션","answer":"테니스의 왕자","hint":"천재 중학생 선수의 성장"},{"category":"애니메이션","answer":"달려라 하니","hint":"육상에 재능을 가진 소녀"},{"category":"애니메이션","answer":"날아라 슈퍼보드","hint":"서유기를 현대적으로 각색한 작품"},{"category":"애니메이션","answer":"요리왕 비룡","hint":"중국을 배경으로 한 천재 요리사의 성장"}];

QUESTION_BANK.push(...[{"category":"브랜드","answer":"스타벅스","hint":"미국의 커피 전문점","subcategory":"카페"},{"category":"브랜드","answer":"맥도날드","hint":"황금색 아치 로고의 패스트푸드","subcategory":"음식점"},{"category":"브랜드","answer":"버거킹","hint":"와퍼를 판매하는 햄버거 체인","subcategory":"음식점"},{"category":"브랜드","answer":"롯데리아","hint":"한국에서 친숙한 햄버거 체인","subcategory":"음식점"},{"category":"브랜드","answer":"맘스터치","hint":"싸이버거로 유명한 체인","subcategory":"음식점"},{"category":"브랜드","answer":"서브웨이","hint":"샌드위치 재료를 직접 고르는 체인","subcategory":"음식점"},{"category":"브랜드","answer":"파리바게뜨","hint":"프랑스풍 이름의 국내 제빵 체인","subcategory":"베이커리"},{"category":"브랜드","answer":"뚜레쥬르","hint":"CJ 계열 제빵 브랜드","subcategory":"베이커리"},{"category":"브랜드","answer":"배스킨라빈스","hint":"31가지 맛으로 알려진 아이스크림","subcategory":"아이스크림"},{"category":"브랜드","answer":"던킨도너츠","hint":"도넛과 커피를 판매하는 체인","subcategory":"카페"},{"category":"브랜드","answer":"코카콜라","hint":"붉은 로고의 탄산음료","subcategory":"음료"},{"category":"브랜드","answer":"펩시콜라","hint":"파란색 계열 로고의 탄산음료","subcategory":"음료"},{"category":"브랜드","answer":"칠성사이다","hint":"국내 대표 투명 탄산음료","subcategory":"음료"},{"category":"브랜드","answer":"포카리스웨트","hint":"파란색 패키지의 이온음료","subcategory":"음료"},{"category":"브랜드","answer":"게토레이","hint":"스포츠 음료 브랜드","subcategory":"음료"},{"category":"브랜드","answer":"아디다스","hint":"세 줄 무늬 스포츠 브랜드","subcategory":"스포츠"},{"category":"브랜드","answer":"뉴발란스","hint":"N 로고 운동화 브랜드","subcategory":"스포츠"},{"category":"브랜드","answer":"언더아머","hint":"미국의 기능성 스포츠웨어","subcategory":"스포츠"},{"category":"브랜드","answer":"노스페이스","hint":"반원형 로고의 아웃도어 브랜드","subcategory":"아웃도어"},{"category":"브랜드","answer":"파타고니아","hint":"환경 보호를 강조하는 아웃도어 브랜드","subcategory":"아웃도어"},{"category":"브랜드","answer":"아크테릭스","hint":"시조새 화석 로고의 아웃도어 브랜드","subcategory":"아웃도어"},{"category":"브랜드","answer":"컨버스","hint":"척 테일러 운동화 브랜드","subcategory":"신발"},{"category":"브랜드","answer":"닥터마틴","hint":"노란 스티치 부츠 브랜드","subcategory":"신발"},{"category":"브랜드","answer":"크록스","hint":"구멍이 뚫린 폼 소재 신발","subcategory":"신발"},{"category":"브랜드","answer":"버버리","hint":"체크무늬 트렌치코트로 유명한 영국 브랜드","subcategory":"명품"},{"category":"브랜드","answer":"루이비통","hint":"LV 모노그램의 프랑스 명품","subcategory":"명품"},{"category":"브랜드","answer":"프라다","hint":"이탈리아의 삼각형 로고 명품","subcategory":"명품"},{"category":"브랜드","answer":"발렌시아가","hint":"스페인에서 시작된 패션 하우스","subcategory":"명품"},{"category":"브랜드","answer":"생로랑","hint":"YSL 로고의 패션 브랜드","subcategory":"명품"},{"category":"브랜드","answer":"보테가베네타","hint":"가죽을 엮는 기법으로 유명한 명품","subcategory":"명품"},{"category":"브랜드","answer":"에르메스","hint":"버킨백을 만드는 프랑스 명품","subcategory":"명품"},{"category":"브랜드","answer":"유니클로","hint":"일본의 기본 의류 브랜드","subcategory":"의류"},{"category":"브랜드","answer":"무인양품","hint":"일본의 간결한 생활용품 브랜드","subcategory":"생활용품"},{"category":"브랜드","answer":"이케아","hint":"스웨덴에서 시작된 조립식 가구 브랜드","subcategory":"가구"},{"category":"브랜드","answer":"다이소","hint":"저가 생활용품 판매점","subcategory":"생활용품"},{"category":"브랜드","answer":"올리브영","hint":"국내 헬스앤뷰티 매장","subcategory":"뷰티"},{"category":"브랜드","answer":"삼성전자","hint":"갤럭시 스마트폰 제조사","subcategory":"전자제품"},{"category":"브랜드","answer":"엘지전자","hint":"디오스와 트롬을 판매하는 기업","subcategory":"전자제품"},{"category":"브랜드","answer":"마이크로소프트","hint":"윈도우 운영체제 개발사","subcategory":"소프트웨어"},{"category":"브랜드","answer":"넷플릭스","hint":"붉은 N 로고의 영상 스트리밍","subcategory":"OTT"},{"category":"브랜드","answer":"유튜브","hint":"재생 버튼 로고의 영상 플랫폼","subcategory":"동영상 플랫폼"},{"category":"브랜드","answer":"인스타그램","hint":"사진과 릴스 중심 소셜 플랫폼","subcategory":"SNS"},{"category":"브랜드","answer":"카카오톡","hint":"노란 말풍선 로고의 메신저","subcategory":"메신저"},{"category":"브랜드","answer":"스포티파이","hint":"초록색 로고의 음악 스트리밍","subcategory":"음악 스트리밍"},{"category":"브랜드","answer":"플레이스테이션","hint":"소니의 게임 콘솔 브랜드","subcategory":"게임"},{"category":"브랜드","answer":"닌텐도","hint":"마리오 게임으로 유명한 일본 기업","subcategory":"게임"},{"category":"브랜드","answer":"폭스바겐","hint":"독일의 VW 로고 자동차","subcategory":"자동차"},{"category":"브랜드","answer":"메르세데스벤츠","hint":"삼각별 로고의 독일 자동차","subcategory":"자동차"},{"category":"브랜드","answer":"람보르기니","hint":"황소 로고의 이탈리아 스포츠카","subcategory":"자동차"},{"category":"브랜드","answer":"롤스로이스","hint":"환희의 여신 장식으로 유명한 자동차","subcategory":"자동차"},{"category":"나라","answer":"대한민국","hint":"한반도 남부의 국가"},{"category":"나라","answer":"캐나다","hint":"오타와가 수도인 국가"},{"category":"나라","answer":"멕시코","hint":"북미 남부의 국가"},{"category":"나라","answer":"브라질","hint":"브라질리아가 수도인 국가"},{"category":"나라","answer":"아르헨티나","hint":"부에노스아이레스가 수도인 국가"},{"category":"나라","answer":"콜롬비아","hint":"보고타가 수도인 국가"},{"category":"나라","answer":"에콰도르","hint":"키토가 수도인 국가"},{"category":"나라","answer":"우루과이","hint":"몬테비데오가 수도인 국가"},{"category":"나라","answer":"파라과이","hint":"아순시온이 수도인 국가"},{"category":"나라","answer":"볼리비아","hint":"수크레가 헌법상 수도인 국가"},{"category":"나라","answer":"프랑스","hint":"파리가 수도인 국가"},{"category":"나라","answer":"스페인","hint":"마드리드가 수도인 국가"},{"category":"나라","answer":"포르투갈","hint":"리스본이 수도인 국가"},{"category":"나라","answer":"이탈리아","hint":"로마가 수도인 국가"},{"category":"나라","answer":"네덜란드","hint":"암스테르담이 수도인 국가"},{"category":"나라","answer":"벨기에","hint":"브뤼셀이 수도인 국가"},{"category":"나라","answer":"스웨덴","hint":"스톡홀름이 수도인 국가"},{"category":"나라","answer":"노르웨이","hint":"오슬로가 수도인 국가"},{"category":"나라","answer":"핀란드","hint":"헬싱키가 수도인 국가"},{"category":"나라","answer":"덴마크","hint":"코펜하겐이 수도인 국가"},{"category":"나라","answer":"아이슬란드","hint":"레이캬비크가 수도인 국가"},{"category":"나라","answer":"아일랜드","hint":"더블린이 수도인 국가"},{"category":"나라","answer":"폴란드","hint":"바르샤바가 수도인 국가"},{"category":"나라","answer":"헝가리","hint":"부다페스트가 수도인 국가"},{"category":"나라","answer":"오스트리아","hint":"빈이 수도인 국가"},{"category":"나라","answer":"스위스","hint":"베른이 연방 도시인 국가"},{"category":"나라","answer":"베트남","hint":"하노이가 수도인 국가"},{"category":"나라","answer":"인도네시아","hint":"수많은 섬으로 이루어진 동남아 국가"},{"category":"나라","answer":"말레이시아","hint":"쿠알라룸푸르가 수도인 국가"},{"category":"나라","answer":"싱가포르","hint":"동남아시아의 도시 국가"}]);
const GENERAL_BANK = require("./general-questions.json");
const CHO = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
function initials(s) {
  return [...s.replace(/\s/g, "")].map(ch => {
    const code = ch.charCodeAt(0) - 0xAC00;
    if (code < 0 || code > 11171) return ch;
    return CHO[Math.floor(code / 588)];
  }).join("");
}
function displayCategory(q){return q.subcategory?`${q.category}(${q.subcategory})`:q.category;}
function normalize(s) { return String(s || "").toLowerCase().replace(/\s/g, "").replace(/[·ㆍ.,!?'"“”‘’\-_:]/g, ""); }
function shuffle(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function publicRoom(room) {
  return {
    code: room.code, hostId: room.hostId, phase: room.phase, wager: room.wager,
    competition:room.competition, teams:room.teams, targetScore: room.targetScore, questionNumber: room.questionNumber,
    countdownEndsAt: room.countdownEndsAt, pendingCategory: room.pendingQuestion ? displayCategory(room.pendingQuestion) : null, pendingType:room.pendingQuestion?.type||"initial",
    players: [...room.players.values()].map(p => ({id:p.id,nickname:p.nickname,rank:p.rank,score:p.score,team:p.team,answered:p.answered,ready:p.ready})),
    current: room.current ? {category:room.current.category, type:room.current.type, imageUrl:room.current.imageUrl, clue:room.current.clue, hint:room.current.hintShown?room.current.hint:null, hintShown:room.current.hintShown, answerShown:room.current.answerShown, answer:room.current.answerShown ? room.current.answer : null, winner:room.current.winner, winnerRank:room.current.winnerRank, winnerTeam:room.current.winnerTeam, startedAt:room.current.startedAt} : null,
    responseLog:room.responseLog||[], reviewMessages:room.phase==='finished'?(room.reviewMessages||[]):[], lastResult: room.lastResult || null
  };
}
const rooms = new Map();
function emitRoom(room) { io.to(room.code).emit("room:update", publicRoom(room)); }
function stopTimers(room) {
  if (room.resultTimer) clearTimeout(room.resultTimer);
  if (room.hintTimer) clearTimeout(room.hintTimer);
  if (room.answerTimer) clearTimeout(room.answerTimer);
  if (room.countdownTimer) clearTimeout(room.countdownTimer);
  room.hintTimer = null; room.answerTimer = null; room.countdownTimer = null;
}
function finishGame(room) {
  stopTimers(room);
  room.phase = "finished";
  const players = [...room.players.values()].sort((a,b)=>b.score-a.score);
  const top = players[0]?.score ?? 0;
  const bottom = players[players.length-1]?.score ?? 0;
  room.lastResult = {
    winners: players.filter(p=>p.score===top).map(p=>p.nickname),
    losers: players.filter(p=>p.score===bottom).map(p=>p.nickname),
    ranking: players.map((p,i)=>({rank:i+1,nickname:p.nickname,rankName:p.rank,score:p.score}))
  };
  if(room.competition==="team"){const teams=[...room.teams].sort((a,b)=>b.score-a.score);room.lastResult.teams=teams;room.lastResult.winners=teams.filter(t=>t.score===teams[0].score).map(t=>t.name);room.lastResult.losers=teams.filter(t=>t.score===teams[teams.length-1].score).map(t=>t.name);}
  emitRoom(room);
}
const questionFrequency=new Map();
const questionId=q=>(q.type||"initial")+"|"+q.category+"|"+normalize(q.answer);
function drawQuestion(room){
 const bank=room.questionBank||QUESTION_BANK.filter(q=>[...q.answer].filter(c=>/[가-힣]/.test(c)).length>=3);
 room.seenQuestions ||= new Set();
 let available=bank.filter(q=>!room.seenQuestions.has(questionId(q)));
 if(!available.length){room.seenQuestions.clear();available=bank;}
 if(!available.length)return null;
 const frequency=q=>questionFrequency.get(questionId(q))||0;
 const least=Math.min(...available.map(frequency));
 available=available.filter(q=>frequency(q)===least);
 const group=q=>(q.type||"initial")+"|"+q.category;
 const types=[...new Set(available.map(q=>q.type||"initial"))];
 const type=types.find(t=>t!==room.lastType)||types[0];
 const candidates=available.filter(q=>(q.type||"initial")===type);
 room.categoryCounts ||= {};
 const groups=[...new Set(candidates.map(group))];
 const min=Math.min(...groups.map(g=>room.categoryCounts[g]||0));
 const selected=shuffle(groups.filter(g=>(room.categoryCounts[g]||0)===min))[0];
 return shuffle(candidates.filter(q=>group(q)===selected))[0];
}
function prepareRound(room) {
  stopTimers(room);
  room.phase = "ready";
  room.questionNumber += 1;
  room.pendingQuestion = drawQuestion(room);
  room.current = null;
  room.countdownEndsAt = null;
  room.players.forEach(p => { p.ready = false; p.answered = false; });
  emitRoom(room);
}
function startQuestion(room) {
  const q = room.pendingQuestion;
  if (!q) return prepareRound(room);
  const id=questionId(q),group=(q.type||"initial")+"|"+q.category;
  room.seenQuestions.add(id);
  questionFrequency.set(id,(questionFrequency.get(id)||0)+1);
  room.categoryCounts[group]=(room.categoryCounts[group]||0)+1;
  room.lastType=q.type||"initial";
  room.pendingQuestion = null;
  room.phase = "playing";
  room.countdownEndsAt = null;
  room.current = {category:displayCategory(q),type:q.type||"initial",imageUrl:q.imageUrl||null,clue:q.clue||initials(q.answer),hint:q.hint,answer:q.answer,aliases:q.aliases||[],hintShown:false,answerShown:false,winner:null,startedAt:Date.now()};
  room.players.forEach(p => { p.answered = false; p.ready = false; });
  room.hintTimer = setTimeout(() => { if(room.current && room.phase === "playing" && !room.current.answerShown) { room.current.hintShown = true; emitRoom(room); } }, 30000);
  room.answerTimer = setTimeout(() => { if(room.current && room.phase === "playing" && !room.current.answerShown) { room.current.answerShown = true; emitRoom(room); room.resultTimer=setTimeout(()=>prepareRound(room),2000); } }, 60000);
  emitRoom(room);
}
function recordResponse(r,p,answer,correct){r.responseLog ||= [];r.responseLog.push({questionNumber:r.questionNumber,nickname:p.nickname,rank:p.rank,team:r.teams.find(t=>t.id===p.team)?.name,answer,correct,elapsed:Math.floor((Date.now()-r.current.startedAt)/1000)});if(r.responseLog.length>2000)r.responseLog.shift();}
function makeCode() {
  let code;
  do { code = Math.random().toString(36).slice(2,6).toUpperCase(); } while (rooms.has(code));
  return code;
}

io.on("connection", socket => {
  socket.on("room:create", ({nickname,rank,wager,targetScore,mode,competition,teamNames}, cb) => {
    const name = String(nickname || "").trim().slice(0,12);
    if (!name) return cb?.({ok:false,error:"닉네임을 입력해 줘."});
    const target = [5,6,7,8].includes(Number(targetScore)) ? Number(targetScore) : 5;
    const code = makeCode();
    const selectedMode = ["initial","general","mix"].includes(mode)?mode:"initial";
    const initialBank=QUESTION_BANK.filter(q=>[...q.answer].filter(c=>/[가-힣]/.test(c)).length>=3);

    const questionBank=selectedMode==="general"?GENERAL_BANK:selectedMode==="mix"?[...initialBank,...GENERAL_BANK]:initialBank;
    const teamMode=competition==="team";
    const names=Array.isArray(teamNames)?teamNames.map(n=>String(n).trim().slice(0,20)):[];
    if(teamMode&&(names.length<2||names.length>4||names.some(n=>!n)||new Set(names).size!==names.length))return cb?.({ok:false,error:"서로 다른 팀 이름을 2~4개 입력해 줘."});
    const room = {competition:teamMode?"team":"solo",teams:teamMode?names.map((name,id)=>({id,name,score:0})):[],questionBank,mode:selectedMode,code,hostId:socket.id,phase:"lobby",wager:String(wager||"").trim(),targetScore:target,questionNumber:0,players:new Map(),questionPool:shuffle(QUESTION_BANK.filter(q=>[...q.answer.replace(/\s/g,"")].filter(c=>/[가-힣]/.test(c)).length>=3)),pendingQuestion:null,current:null,lastResult:null,hintTimer:null,answerTimer:null,countdownTimer:null,countdownEndsAt:null};
    room.players.set(socket.id,{id:socket.id,resumeToken:crypto.randomBytes(24).toString("hex"),nickname:name,rank:String(rank||"사원"),score:0,team:null,answered:false,ready:false});
    rooms.set(code,room); socket.join(code); cb?.({ok:true,code,resumeToken:room.players.get(socket.id).resumeToken,room:publicRoom(room)});
  });
  socket.on("room:join", ({code,nickname,rank}, cb) => {
    const room = rooms.get(String(code||"").toUpperCase());
    if (!room) return cb?.({ok:false,error:"방을 찾을 수 없어. 초대 코드를 확인해 줘."});
    if (room.phase !== "lobby") return cb?.({ok:false,error:"이미 게임이 시작된 방이야."});
    if (room.players.size >= 20) return cb?.({ok:false,error:"최대 20명까지 참여할 수 있어."});
    const name = String(nickname||"").trim().slice(0,12);
    if (!name) return cb?.({ok:false,error:"닉네임을 입력해 줘."});
    if ([...room.players.values()].some(p=>p.nickname===name)) return cb?.({ok:false,error:"이미 사용 중인 닉네임이야."});
    room.players.set(socket.id,{id:socket.id,resumeToken:crypto.randomBytes(24).toString("hex"),nickname:name,rank:String(rank||"사원"),score:0,team:null,answered:false,ready:false});
    socket.join(room.code); emitRoom(room); cb?.({ok:true,resumeToken:room.players.get(socket.id).resumeToken,room:publicRoom(room)});
  });
  socket.on("team:select",({code,team},cb)=>{const r=rooms.get(String(code||"").toUpperCase()),p=r?.players.get(socket.id);if(!p||r.phase!=="lobby"||r.competition!=="team"||!r.teams.some(t=>t.id===team))return cb?.({ok:false});p.team=team;emitRoom(r);cb?.({ok:true});});
  socket.on("room:resume",({code,token},cb)=>{const r=rooms.get(String(code||"").toUpperCase());const p=r&&[...r.players.values()].find(p=>p.resumeToken===token&&typeof token==="string");if(!p)return cb?.({ok:false});const old=p.id;if(old!==socket.id&&io.sockets.sockets.has(old))return cb?.({ok:false});clearTimeout(p.disconnectTimer);p.disconnectTimer=null;r.players.delete(old);p.id=socket.id;r.players.set(socket.id,p);if(r.hostId===old)r.hostId=socket.id;socket.join(r.code);emitRoom(r);cb?.({ok:true,room:publicRoom(r)});});
  socket.on("room:sync", ({code}, cb) => { const r=rooms.get(String(code||"").toUpperCase()); if(r && r.players.has(socket.id)) {clearTimeout(r.players.get(socket.id).disconnectTimer);r.players.get(socket.id).disconnectTimer=null;socket.join(r.code);cb?.({ok:true,room:publicRoom(r)});}; else cb?.({ok:false}); });
  socket.on("game:start", ({code}, cb) => {
    const r=rooms.get(String(code||"").toUpperCase());
    if(!r || r.hostId!==socket.id || r.phase!=="lobby") return cb?.({ok:false,message:"방장만 게임을 시작할 수 있어."});
    if(r.competition==="team"&&([...r.players.values()].some(p=>p.team===null)||r.teams.some(t=>![...r.players.values()].some(p=>p.team===t.id))))return cb?.({ok:false,message:"모든 참가자가 팀을 선택하고 각 팀에 한 명 이상 있어야 해."});
    prepareRound(r); cb?.({ok:true});
  });
  socket.on("round:ready", ({code,ready}, cb) => {
    const r=rooms.get(String(code||"").toUpperCase()), p=r?.players.get(socket.id);
    if(!r || r.phase!=="ready" || !p) return cb?.({ok:false,room:r&&p?publicRoom(r):null});
    p.ready = ready === false ? false : true;
    if(r.players.size && [...r.players.values()].every(p=>p.ready)) {
      r.phase="countdown";
      r.countdownEndsAt=Date.now()+5000;
      r.countdownTimer=setTimeout(()=>{if(r.phase==="countdown") startQuestion(r);},5000);
    }
    emitRoom(r); cb?.({ok:true,ready:p.ready});
  });
  socket.on("countdown:start", ({code}, cb) => {
    const r=rooms.get(String(code||"").toUpperCase());
    if(!r || r.hostId!==socket.id || r.phase!=="ready") return cb?.({ok:false,message:"방장만 카운트다운을 시작할 수 있어."});
    const everyoneReady = r.players.size > 0 && [...r.players.values()].every(p=>p.ready);
    if(!everyoneReady) return cb?.({ok:false,message:"아직 준비하지 않은 참가자가 있어."});
    r.phase = "countdown";
    r.countdownEndsAt = Date.now() + 5000;
    emitRoom(r);
    r.countdownTimer = setTimeout(() => { if(r.phase === "countdown") startQuestion(r); }, 5000);
    cb?.({ok:true});
  });
  socket.on("answer:submit", ({code,answer}, cb) => {
    const r=rooms.get(String(code||"").toUpperCase()), p=r?.players.get(socket.id);
    if(!r || r.phase!=="playing" || !p || !r.current || r.current.answerShown) return cb?.({ok:false,message:"지금은 답안을 제출할 수 없어."});
    const submitted=String(answer||"").trim().slice(0,100);if(!submitted)return cb?.({ok:false});
    if(Date.now()-(p.lastSubmit||0)<500)return cb?.({ok:false,message:"잠시 후 다시 제출해 줘."});p.lastSubmit=Date.now();
    const accepted=[r.current.answer,...r.current.aliases].map(normalize);
    if(accepted.includes(normalize(submitted)) && normalize(submitted)) {
      p.score++; const team=r.teams.find(t=>t.id===p.team);if(team)team.score++;r.current.winnerTeam=team?.name; p.answered=true; r.current.winner=p.nickname; r.current.winnerRank=p.rank;
      stopTimers(r); r.current.answerShown=true;
      recordResponse(r,p,submitted,true);
      io.to(r.code).emit("answer:correct",{nickname:p.nickname});
      emitRoom(r); r.resultTimer=setTimeout(()=>{if((team?team.score:p.score)>=r.targetScore) finishGame(r); else prepareRound(r);},2000);
      cb?.({ok:true,correct:true});
    } else { recordResponse(r,p,submitted,false);emitRoom(r);io.to(r.code).emit("answer:wrong",{nickname:p.nickname,rank:p.rank,team:r.teams.find(t=>t.id===p.team)?.name,answer:submitted,questionNumber:r.questionNumber}); cb?.({ok:true,correct:false,message:"오답! 다시 도전해 봐."}); }
  });
  socket.on("game:next", ({code}, cb) => {
    const r=rooms.get(String(code||"").toUpperCase());
    if(!r || r.hostId!==socket.id || r.phase!=="playing" || !r.current?.answerShown) return cb?.({ok:false,message:"정답 공개 후 다음 문제를 진행할 수 있어."});
    prepareRound(r); cb?.({ok:true});
  });
  socket.on("game:reveal", ({code}, cb) => {
    const r=rooms.get(String(code||"").toUpperCase());
    if(!r || r.hostId!==socket.id || r.phase!=="playing" || !r.current || r.current.answerShown) return cb?.({ok:false});
    stopTimers(r); r.current.answerShown=true; emitRoom(r); r.resultTimer=setTimeout(()=>prepareRound(r),2000); cb?.({ok:true});
  });
  socket.on("review:send",({code,message},cb)=>{const r=rooms.get(String(code||"").toUpperCase()),p=r?.players.get(socket.id);if(!p||r.phase!=="finished")return cb?.({ok:false});const value=String(message||"").trim().slice(0,200);if(!value)return cb?.({ok:false});if(Date.now()-(p.lastReview||0)<500)return cb?.({ok:false,message:"잠시 후 다시 전송해 줘."});p.lastReview=Date.now();r.reviewMessages ||= [];r.reviewMessages.push({nickname:p.nickname,rank:p.rank,team:r.teams.find(t=>t.id===p.team)?.name,message:value});if(r.reviewMessages.length>100)r.reviewMessages.shift();emitRoom(r);cb?.({ok:true});});
  socket.on("disconnect",()=>{for(const r of rooms.values()){const p=r.players.get(socket.id);if(!p)continue;clearTimeout(p.disconnectTimer);p.disconnectTimer=setTimeout(()=>{if(io.sockets.sockets.has(socket.id)||r.players.get(socket.id)!==p)return;r.players.delete(socket.id);if(r.hostId===socket.id)r.hostId=r.players.keys().next().value;if(!r.players.size){stopTimers(r);rooms.delete(r.code);return;}if(r.phase==="ready"&&[...r.players.values()].every(p=>p.ready)){r.phase="countdown";r.countdownEndsAt=Date.now()+5000;r.countdownTimer=setTimeout(()=>{if(r.phase==="countdown")startQuestion(r);},5000);}emitRoom(r);},120000);}});

});
server.listen(PORT,"0.0.0.0",()=>console.log(`PLAYROOM running on http://localhost:${PORT}`));
