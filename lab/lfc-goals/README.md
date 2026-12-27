# 리버풀 골 픽셀 영상 — 시제품 (결정 전, 게시에 쓰이지 않음)
- 준비: `mkdir lib && cd lib && npm init -y && npm i galmuri@2.40.0`(글꼴)
- `ger.html`: 2005 결승 제라드 골(StatsBomb 공개 데이터 match 2302764, 슛 순간 선수 위치 포함 — 게시 때 출처·로고 표시 필요) · `node snd.js ger` 는 합성 소리 `ger.wav`
- 이스탄불 결승: `ger`(1편) · `smi`(2편) · `alo`(3편) · `dud`+`pen`+`cup`(4편, 이어 붙임). 공통 선수·색은 `lib05.js`
- 순서: `node dur.js smi`(마지막 숫자 = 프레임 수) → `node render.js smi seg 0 N` → `node snd.js smi` → ffmpeg 로 합침
- `an.js`: 소리의 높은 대역 비율 확인(함성이 지직거리는지) · 편성표 `series.md` · 주간 루틴 초안 `routine.md`
- `son.html`: 경기 글만 보고 배치한 예시 · `auto.js`: 이벤트 줄 → 장면 도구(데이터는 넣지 않음)
- **ESPN 데이터는 쓰지 않는다**(2026-12-28 약관 확인 — 자동 수집·2차 창작 금지). 스탯츠밤은 로고 표시, 상업적 이용 금지
