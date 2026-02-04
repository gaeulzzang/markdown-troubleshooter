import * as vscode from 'vscode';

export function getHtmlContent(webview: vscode.Webview, scriptUri: vscode.Uri, styleUri: vscode.Uri): string {
    const nonce = getNonce();

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Troubleshooting Generator</title>
    <link href="${styleUri}" rel="stylesheet">
</head>
<body>
    <div class="container">
        <h1>Troubleshooting Generator</h1>
        
        <div id="inputSection">
            <p class="description">에러 로그나 질문을 입력해주세요. AI가 트러블슈팅 문서로 정리해줍니다.</p>
            <div class="input-group">
                <label for="userInput">Log / Question</label>
                <textarea id="userInput" placeholder="여기에 로그나 질문을 붙여넣으세요..."></textarea>
            </div>
            <button id="generateBtn">트러블슈팅 생성하기 (AI)</button>
            <div id="loading" class="hidden">
                <span class="spinner"></span> 정리 중입니다...
            </div>
        </div>

        <div id="resultSection" class="hidden">
            <h2>정리된 내용 (확인 및 수정)</h2>
            
            <div class="input-group">
                <label for="title">Title</label>
                <input type="text" id="title" />
            </div>

            <div class="input-group">
                <label for="overview">Overview (배경)</label>
                <textarea id="overview" rows="3"></textarea>
            </div>

            <div class="input-group">
                <label for="problem">Problem (문제)</label>
                <textarea id="problem" rows="4"></textarea>
            </div>

            <div class="input-group">
                <label for="process">Process (해결 과정)</label>
                <textarea id="process" rows="6"></textarea>
            </div>

            <div class="input-group">
                <label for="solution">Solution (해결 방법)</label>
                <textarea id="solution" rows="4"></textarea>
            </div>

            <div class="input-group">
                <label for="lessons">Lessons (배운 점)</label>
                <textarea id="lessons" rows="3"></textarea>
            </div>

            <div class="button-row">
                <button id="regenerateBtn" class="secondary">다시 생성</button>
                <button id="copyMarkdownBtn">Markdown 복사하기</button>
            </div>
        </div>

    </div>
    <script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`;
}

function getNonce() {
    let text = '';
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 32; i++) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
}
