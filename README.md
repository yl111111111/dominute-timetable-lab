# Do.minute plan · 시간표 스크린샷 인식

시간표 앱 스크린샷에서 요일·시간(칸 위치)과 강의명·강의실(글자 인식)을 찾아 표로 정리하는 정적 페이지입니다.
Do.minute plan 앱의 "스크린샷으로 가져오기" 화면이 이 페이지를 웹뷰로 엽니다(`?app=1`).

- 이미지는 브라우저(웹뷰) 안에서만 처리되고 어디에도 업로드·저장되지 않습니다.
- 서버 코드, API 키, 유료 API 없음. GitHub Pages로 무료 호스팅.
- 글자 인식: [tesseract.js](https://github.com/naptha/tesseract.js) 7.0.0 (Apache-2.0), 언어 데이터 kor·eng (tessdata_fast, Apache-2.0) — `lang/*.js`에 base64로 담음.
