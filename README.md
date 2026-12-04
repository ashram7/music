# 🎧 Mood Music

기분을 고르면 iTunes Search API로 어울리는 음악을 찾아 추천해 주는 React + Vite 웹앱입니다.

## 기능
- 하단 메뉴 4개: **홈 · 검색 · 내 음악 · 설정** (데스크톱에서는 상단 메뉴)
- 홈: 6가지 감정(행복/슬픔/신남/평온/설렘/화남) 선택 → 한국 음악을 우선으로 30곡 추천, "다른 곡 추천"
- 검색: 곡명·가수로 직접 검색 (한국 음악 우선)
- 내 음악: 즐겨찾기 (LocalStorage 저장), 감정별로 보기
- 설정: 화면 테마(밝은 모드 / 다크 모드 / 자동), 미리듣기 볼륨, 즐겨찾기 전체 삭제
- 헤더 오른쪽 햄버거 메뉴: 탭 이동, 기분으로 바로 듣기, 화면 테마 전환
- 30초 미리듣기 + **연속 재생**: 곡을 누르면 그 목록이 이어서 자동 재생, 화면 하단 재생 바(이전/재생/다음/닫기), 잠금 화면 제어
- **가수·앨범 상세**: 곡 카드에서 가수 이름을 누르면 인기 곡·앨범·싱글(iTunes Lookup API), 앨범을 누르면 수록곡. 브라우저 뒤로 가기 지원
- 감정에 따라 상단 띠·주색·배경 색이 부드럽게 전환 (기본 오렌지)

## 디자인
- Figma 디자인의 레이아웃·수치(흰 카드 + 그림자, 알약형 버튼, 밑줄형 검색창, 72px 하단바, Noto Sans KR, 선 두께 1.8 아이콘, 노랑 강조색 `#ffc926`)를 오렌지 톤으로 적용
- 로고: 05 무드 레코드(6가지 감정 색 LP판) — `src/components/icons/LogoMarks.jsx`, 파비콘 `public/favicon.svg`·`favicon-32.png`·`apple-touch-icon.png`
- 감정 아이콘: `src/components/icons/MoodIcons.jsx`의 B 세트(컬러 캐릭터)
- 시안 비교 페이지(개발용, 배포 제외): `npm run dev` 후 `/icon-picker.html`(감정 아이콘 A/B/C), `/logo-picker.html`(로고 01~05)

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
├─ api/itunes.js            # iTunes Search·Lookup API 호출 (fetch, 실패 시 JSONP)
├─ data/moods.js            # 감정별 키워드·테마 색·아이콘 세트
├─ hooks/                   # useLocalStorage, useAudioPlayer(재생 대기열), useTheme, useLoader
├─ components/              # Logo, SideMenu, ThemeSwitch, MiniPlayer, MoodSelector, SongGrid, SongCard, SongList, AlbumGrid, EmptyState
│  └─ icons/                # MoodIcons(감정 아이콘 A/B/C), LogoMarks(로고 01~05), NavIcons(Figma 하단바 아이콘)
├─ views/                   # HomeView, SearchView, LibraryView, SettingsView, ArtistView, AlbumView
├─ picker/                  # 감정 아이콘·로고 시안 비교 페이지 (개발용)
├─ App.jsx
└─ index.css
```
