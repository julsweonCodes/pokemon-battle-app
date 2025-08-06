# 🧩 몬스터 배틀 토너먼트

실시간 배틀, 토너먼트, 통계 추적, 성능 테스트 기능을 갖춘 포켓몬 스타일의 배틀 시뮬레이터 웹 애플리케이션입니다. 사용자는 커스텀 포켓몬을 생성하고 전투를 시뮬레이션하며, 데이터를 분석하거나 캐시 성능을 테스트할 수 있습니다.

---

## ⚙️ 프로젝트 소개

이 애플리케이션은 다음과 같은 주요 기능을 포함합니다:

### 🐾 포켓몬 관리
- `/pokemon` 페이지에서 커스텀 포켓몬 생성 및 관리
- 체력, 공격력, 방어력, 속도 등의 스탯 추가 가능

### ⚔️ 배틀 시뮬레이터
- `/battle` 페이지에서 1:1 실시간 배틀 시뮬레이션
- 전투 로그가 실시간으로 갱신되어 전투 흐름 확인 가능
- 오토 배틀러 기능으로 약 2초 간격으로 자동 전투 실행

### 🏆 토너먼트 시스템
- `/tournaments` 페이지에서 토너먼트 생성 및 결과 확인
- 실시간 토너먼트 브래킷 시각화 제공

### 📊 통계 보기
- `/statistics` 페이지에서 전체 포켓몬의 승률, 전투 횟수 등 통계 확인

### 🧪 성능 벤치마킹
- `/admin/performance` 페이지에서 캐시 성능 테스트 가능 (관리자 전용)
- Dexie.js (IndexedDB)를 이용한 클라이언트 사이드 캐싱으로 반응성 향상

---

## 🧱 프로젝트 구조

이 프로젝트는 Next.js, Prisma ORM, PostgreSQL, Docker 등 최신 풀스택 기술로 구성되어 있습니다.

```plaintext
├── prisma/                 # Prisma 스키마 및 마이그레이션 설정
├── public/                 # 정적 자산
├── src/
│   ├── app/                # Next.js 앱 디렉토리 (라우팅 및 페이지)
│   ├── components/         # 재사용 가능한 UI 컴포넌트
│   ├── db/                 # Prisma 클라이언트 및 DB 헬퍼
│   ├── lib/                # 유틸리티 함수 및 캐싱 로직 (Dexie.js 등)
│   ├── services/           # 비즈니스 로직 (배틀, 토너먼트 등)
│   ├── types/              # 포켓몬, 배틀, 통계 관련 타입 정의
│   └── styles/             # 전역 및 컴포넌트 스타일
├── .env                    # 환경 변수 설정
├── docker-compose.yml     # 도커 컴포즈 설정
├── Dockerfile              # Next.js 앱용 멀티스테이지 빌드 설정
├── package.json            # 의존성 및 스크립트 정의
└── README.md               # 프로젝트 문서
```

---

## 🐳 Docker로 실행하기

Docker Compose를 이용하여 프로젝트를 실행하려면 다음 명령어를 입력하세요:

```bash
docker-compose up
```

모든 컨테이너가 실행된 후 `http://localhost:3000`에 접속하면 애플리케이션을 사용할 수 있습니다.

---

## 📚 참고 자료

- 본 프로젝트는 Vercel에서 제공한 Next.js 멀티스테이지 Dockerfile 템플릿을 사용했습니다:  
  https://github.com/vercel/next.js/blob/canary/examples/with-docker/Dockerfile
