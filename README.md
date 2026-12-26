# fuelhistory — 주유기록

차량별 주유·연비·정비 기록 페이지.

## 설정
1. `index.html`의 `firebaseConfig`에 Firebase 웹 앱 설정값 입력 (비워 두면 브라우저에만 저장)
2. Firebase에서 Google 로그인·Firestore 사용 설정, 배포 도메인을 승인된 도메인에 추가, `firestore.rules` 적용
3. Vercel 환경변수 `OPINET_KEY`에 오피넷 API 키 등록 (저장소에는 키를 넣지 않음)
