# 🍅 Pomodoro Timer

시간 관리를 위한 간단하고 효과적인 포모도로 타이머 웹 애플리케이션

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?logo=vite)

## 📖 소개

포모도로 타이머는 [포모도로 기법(Pomodoro Technique)](https://francescocirillo.com/pages/pomodoro-technique)을 실천할 수 있도록 도와주는 웹 기반 타이머입니다. 25분 작업, 5분 휴식의 사이클을 통해 집중력을 높이고 생산성을 향상시킬 수 있습니다.

### ✨ 주요 기능

- ⏱️ **정확한 타이머**: 25분 작업, 5분 짧은 휴식, 15분 긴 휴식
- 🔄 **자동 모드 전환**: 타이머 종료 시 자동으로 다음 모드로 전환
- 📊 **포모도로 카운터**: 완료한 작업 세션 추적
- 🔔 **알림 기능**: 소리와 브라우저 알림으로 타이머 종료 알림
- ⚙️ **커스터마이징**: 작업/휴식 시간 자유롭게 설정
- 💾 **설정 저장**: 브라우저에 설정 자동 저장
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원

## 🚀 빠른 시작

### 사전 요구사항

- Node.js 18+ 
- npm 또는 yarn

### 설치 및 실행

```bash
# 저장소 클론
git clone https://github.com/your-username/pomodoro-timer.git
cd pomodoro-timer

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 브라우저에서 http://localhost:5173 접속
```

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

## 📦 기술 스택

- **프레임워크**: React 18
- **빌드 도구**: Vite 5
- **스타일링**: Tailwind CSS
- **상태 관리**: React Hooks
- **저장소**: LocalStorage API
- **배포**: Vercel

## 🎨 사용 방법

### 기본 사용법

1. **타이머 시작**
   - "START" 버튼을 클릭하여 25분 작업 타이머 시작
   - 타이머가 실행되는 동안 일시정지/재개 가능

2. **휴식 시간**
   - 작업 타이머 종료 시 자동으로 5분 휴식 시작
   - 4번의 작업 완료 후 15분 긴 휴식

3. **설정 변경**
   - 설정 버튼(⚙️)을 클릭하여 시간 커스터마이징
   - 알림 소리 및 볼륨 조절
   - 자동 시작 여부 설정

### 키보드 단축키

- `Space`: 타이머 시작/일시정지
- `R`: 타이머 리셋
- `S`: 설정 열기

## 📁 프로젝트 구조

```
pomodoro-timer/
├── public/              # 정적 파일
│   └── sounds/         # 알림 소리 파일
├── src/
│   ├── components/     # React 컴포넌트
│   │   ├── Timer.jsx          # 타이머 디스플레이
│   │   ├── Controls.jsx       # 컨트롤 버튼
│   │   ├── ModeSelector.jsx   # 모드 선택 탭
│   │   ├── PomodoroCounter.jsx # 완료 카운터
│   │   ├── Settings.jsx       # 설정 모달
│   │   └── Stats.jsx          # 통계 화면
│   ├── hooks/          # 커스텀 훅
│   │   ├── useTimer.js        # 타이머 로직
│   │   ├── useSettings.js     # 설정 관리
│   │   └── useNotification.js # 알림 기능
│   ├── utils/          # 유틸리티 함수
│   │   ├── timeFormat.js      # 시간 포맷팅
│   │   └── storage.js         # LocalStorage 관리
│   ├── App.jsx         # 메인 앱 컴포넌트
│   ├── App.css         # 스타일
│   └── main.jsx        # 진입점
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🔧 개발 가이드

### 환경 변수

프로젝트 루트에 `.env` 파일 생성:

```env
VITE_APP_TITLE=Pomodoro Timer
VITE_WORK_DURATION=25
VITE_SHORT_BREAK_DURATION=5
VITE_LONG_BREAK_DURATION=15
```

### 커스터마이징

#### 색상 변경

`tailwind.config.js`에서 색상 테마 수정:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        work: '#BA4949',      // 작업 모드
        shortBreak: '#38858A', // 짧은 휴식
        longBreak: '#397097',  // 긴 휴식
      }
    }
  }
}
```

#### 기본 타이머 시간 변경

`src/hooks/useSettings.js`에서 기본값 수정:

```javascript
const DEFAULT_SETTINGS = {
  workDuration: 25,        // 분
  shortBreakDuration: 5,   // 분
  longBreakDuration: 15,   // 분
  pomodorosUntilLongBreak: 4
}
```

## 🧪 테스트

```bash
# 단위 테스트 실행
npm run test

# 테스트 커버리지
npm run test:coverage
```

## 📱 배포

### Vercel 배포

1. Vercel 계정 연결:
```bash
npm install -g vercel
vercel login
```

2. 배포:
```bash
vercel
```

3. 프로덕션 배포:
```bash
vercel --prod
```

### GitHub Pages 배포

```bash
# gh-pages 브랜치에 배포
npm run deploy
```

## 🤝 기여하기

기여는 언제나 환영합니다! 다음 단계를 따라주세요:

1. 프로젝트 Fork
2. Feature 브랜치 생성 (`git checkout -b feature/AmazingFeature`)
3. 변경사항 커밋 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 Push (`git push origin feature/AmazingFeature`)
5. Pull Request 생성

### 코딩 컨벤션

- ESLint 규칙 준수
- Prettier로 코드 포맷팅
- 컴포넌트는 PascalCase, 함수는 camelCase
- 의미 있는 커밋 메시지 작성

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 👥 만든 사람

- **개발자 이름** - [GitHub](https://github.com/your-username)

## 🙏 감사의 말

- [Pomofocus](https://pomofocus.io) - 디자인 영감
- [Francesco Cirillo](https://francescocirillo.com) - 포모도로 기법 창시자
- React 및 Vite 커뮤니티

## 📮 문의

프로젝트에 대한 질문이나 제안이 있으시면 [Issues](https://github.com/your-username/pomodoro-timer/issues)를 통해 알려주세요.

## 🗺️ 로드맵

### v1.0 (현재)
- [x] 기본 타이머 기능
- [x] 모드 전환
- [x] 알림 기능
- [x] 설정 저장

### v1.1 (계획)
- [ ] 통계 대시보드
- [ ] 작업 목록 관리
- [ ] 다크모드 지원
- [ ] PWA 지원

### v2.0 (미래)
- [ ] 사용자 계정
- [ ] 클라우드 동기화
- [ ] 팀 협업 기능
- [ ] 모바일 앱

---

⭐ 이 프로젝트가 유용하다면 Star를 눌러주세요!

🍅 Happy Pomodoro-ing!
