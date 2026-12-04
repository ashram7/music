# 🎧 Mood Music

기분을 고르면 iTunes Search API로 어울리는 음악을 찾아 추천해 주는 React + Vite 웹앱입니다.

## 기능
- 6가지 감정(행복/슬픔/신남/평온/설렘/화남) 선택 → 감정별 키워드로 음악 검색
- 앨범 이미지, 곡명, 가수 이름을 카드로 표시
- 30초 미리듣기 (한 번에 한 곡, 진행 바 표시)
- 즐겨찾기 (LocalStorage 저장, 새로고침해도 유지)
- 감정에 따라 배경 그라데이션 색상이 부드럽게 전환
- "다른 곡 추천" 버튼으로 다른 키워드로 다시 검색

## 실행
```bash
npm install
npm run dev
```

## GitHub Pages 배포

### 방법 1: GitHub Actions (권장)
1. GitHub에 저장소를 만들고 `master` 브랜치에 push
2. 저장소 **Settings → Pages → Source** 를 **GitHub Actions** 로 변경
3. push할 때마다 `.github/workflows/deploy.yml` 이 자동으로 빌드·배포합니다
4. 주소: `https://<사용자명>.github.io/<저장소명>/`

### 방법 2: gh-pages 패키지
```bash
npm run deploy
```
`gh-pages` 브랜치에 `dist` 가 올라갑니다. Settings → Pages 에서 Source를 `gh-pages` 브랜치로 지정하세요.

> `vite.config.js` 의 `base: './'` 덕분에 저장소 이름과 관계없이 동작합니다.

## 구조
```
src/
├─ api/itunes.js            # iTunes Search API 호출 (fetch, 실패 시 JSONP)
├─ data/moods.js            # 감정별 키워드·색상
├─ hooks/useLocalStorage.js # LocalStorage 동기화 훅
├─ hooks/useAudioPlayer.js  # 미리듣기 오디오 관리
├─ components/              # MoodSelector, SongGrid, SongCard
├─ App.jsx
└─ index.css
```
