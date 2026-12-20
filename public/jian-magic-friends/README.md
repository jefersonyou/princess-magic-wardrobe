# 지안이의 마법 친구 · Jian’s Magic Friends
정적 HTML과 Canvas 2D로 실행합니다. 프로젝트에서 `python3 -m http.server 8080` 실행 후 http://localhost:8080 접속. 첫 로딩은 인터넷 연결 상태에서 완료하세요. iOS는 Safari 공유 메뉴에서 홈 화면에 추가합니다.

왼쪽 위에서 친구와 이름을 바꾸고 아래 가운데에서 방을 고릅니다. 아래 도구를 좌우로 밀어 더 봅니다. 음식은 터치하거나 입으로 끌어 주세요. 욕실은 도구 선택 후 문지릅니다. 설정에서 JSON 백업을 내려받습니다. 기록은 브라우저별 localStorage jian-v1에 저장되므로 기기 이동 전 백업하세요.

## 배포
GitHub에 빈 jian-magic-friends 저장소를 만들고 Settings → Pages → Source에서 GitHub Actions를 선택합니다. develop에 소스를 올리고 테스트 성공 후 main에 병합합니다. 새 버전마다 sw.js version을 변경하고 CHANGELOG.md에 기록합니다. 배포 후 git tag v0.1.0 및 git push origin v0.1.0으로 표시합니다. 복구는 이전 태그의 파일을 새 커밋으로 반영하고 캐시 버전을 올립니다. 저장 키는 유지합니다.

로컬 검사에는 npm ci 및 npx playwright install chromium이 필요합니다. 상위 디렉터리에서 python3 -m http.server 8181 실행 후 프로젝트에서 node test.cjs 실행. CHROME 환경 변수로 설치된 Chromium 경로 지정 가능.

## 에셋
700×900 캔버스. r 배경, h 머리, d 의상, s 신발, i 버튼, long 승인 헤어, legs 다리. game.js의 centers는 턱 기준점입니다. 추가할 때 목록과 sw.js의 캐시 개수도 갱신합니다. 얼굴과 머리는 현재 한 세트이고 의상은 팔 포함 한 벌입니다.
음악은 score.py에서 자체 작곡한 악보를 시스템 TimGM6mb로 렌더링했습니다. 첫 터치 후 재생하며 상단 음표 버튼으로 전환합니다. wardrobe.cjs 검사에는 GAME_URL을 실행 중인 게임 주소로 지정합니다.
