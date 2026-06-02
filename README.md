# 포트폴리오 사이트

`docs/Ex_Portfolio.md`의 내용을 바탕으로 제작한 Next.js 기반 포트폴리오 사이트입니다.

## 기술 스택

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## 주요 구성

- `src/lib/resumeData.ts`: 포트폴리오 데이터 소스
- `src/components/*`: 섹션별 UI 컴포넌트
- `public/assets/*`: 프로젝트 섹션에 사용하는 이미지 에셋
- `docs/Ex_Portfolio.md`: 원본 포트폴리오 문서

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속합니다.

## 빌드

```bash
npm run build
npm start
```

## Vercel 배포

1. 저장소를 GitHub에 푸시합니다.
2. [Vercel](https://vercel.com/)에서 **New Project**를 선택해 저장소를 연결합니다.
3. Framework Preset은 `Next.js`를 사용합니다.
4. 기본 Build Command(`npm run build`)와 Output 설정을 유지한 뒤 배포합니다.

## 문서 위치

- 기존 `Ex_Portfolio.md`는 `docs/Ex_Portfolio.md`로 이동해 정리했습니다.
