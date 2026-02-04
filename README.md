# Markdown Troubleshooter

**Markdown Troubleshooter**는 개발 중 마주치는 에러 로그나 복잡한 문제를 AI를 이용해 구조화된 트러블슈팅 문서로 정리해주는 VS Code 확장 프로그램입니다.

## 기능 (Features)

1.  **AI 기반 분석**: 에러 로그나 질문을 입력하면 문제의 원인과 해결 과정을 분석합니다.
2.  **구조화된 템플릿**:
    *   배경 (Overview)
    *   문제 (Problem)
    *   해결 과정 (Process)
    *   해결 방법 (Solution)
    *   배운 점 (Lessons Learned)
3.  **Velog 최적화**: 생성된 문서를 Markdown 형식으로 클립보드에 복사하여 블로그에 바로 붙여넣을 수 있습니다.

## 사용 방법 (Usage)

1.  `Cmd+Shift+P` (macOS) 또는 `Ctrl+Shift+P` (Windows/Linux)를 눌러 명령 팔레트를 엽니다.
2.  `Troubleshooter: Generate Guide`를 검색하여 실행합니다.
3.  나타나는 패널에 에러 로그나 상황을 입력하고 **"트러블슈팅 생성하기 (AI)"** 버튼을 클릭합니다.
4.  AI가 생성한 내용을 확인하고 필요하면 수정한 뒤, **"Markdown 복사하기"** 버튼을 누릅니다.

## 요구 사항 (Requirements)

*   이 확장은 **GitHub Copilot Chat** 확장이 설치되어 있고 활성화된 상태여야 작동합니다. (VS Code Language Model API 사용)

## 개발 및 테스트 (Development)

1.  이 저장소를 클론합니다.
2.  `pnpm install`로 의존성을 설치합니다.
3.  `F5`를 눌러 디버깅 모드(Extension Development Host)를 실행합니다.
