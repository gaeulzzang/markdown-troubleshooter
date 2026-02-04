import * as vscode from 'vscode';
import { getHtmlContent } from './template';
import { generateTroubleshooting } from '../../generator/ai';
import { TroubleshootingData } from '../../types';
import { generateMarkdown } from '../../generator/markdown';

export class TroubleshootingWebview {
    public static currentPanel: TroubleshootingWebview | undefined;
    private readonly _panel: vscode.WebviewPanel;
    private readonly _extensionUri: vscode.Uri;
    private _disposables: vscode.Disposable[] = [];

    private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri, initialText: string = '') {
        this._panel = panel;
        this._extensionUri = extensionUri;

        this._update();

        this._panel.onDidDispose(() => this.dispose(), null, this._disposables);

        this._panel.onDidChangeViewState(
            e => {
                if (this._panel.visible) {
                    this._update();
                }
            },
            null,
            this._disposables
        );

        this._panel.webview.onDidReceiveMessage(
            async message => {
                switch (message.command) {
                    case 'generate':
                        await this.handleGenerate(message.text);
                        return;
                    case 'copy':
                        await this.handleCopy(message.data);
                        return;
                    case 'webviewLoaded':
                        // When webview is loaded, send the initial text if available
                        if (initialText) {
                            this._panel.webview.postMessage({ command: 'setInitialText', text: initialText });
                        }
                        return;
                }
            },
            null,
            this._disposables
        );
    }

    private async handleGenerate(userInput: string) {
        try {
            const data = await generateTroubleshooting(userInput, new vscode.CancellationTokenSource().token);
            this._panel.webview.postMessage({
                command: 'showResult',
                data: data
            });
        } catch (error) {
            vscode.window.showErrorMessage(`Generation failed: ${error instanceof Error ? error.message : String(error)}`);
            this._panel.webview.postMessage({ command: 'error', error: String(error) });
        }
    }

    private async handleCopy(data: TroubleshootingData) {
        try {
            const markdown = generateMarkdown(data);
            await vscode.env.clipboard.writeText(markdown);
            vscode.window.showInformationMessage('Markdown copied to clipboard!');
        } catch (error) {
            vscode.window.showErrorMessage('Failed to copy markdown.');
        }
    }

    public static createOrShow(extensionUri: vscode.Uri, initialText: string = '') {
        const column = vscode.window.activeTextEditor
            ? vscode.window.activeTextEditor.viewColumn
            : undefined;

        if (TroubleshootingWebview.currentPanel) {
            TroubleshootingWebview.currentPanel._panel.reveal(column);
            // Update the existing panel with new text if provided
            if (initialText) {
                 TroubleshootingWebview.currentPanel._panel.webview.postMessage({ command: 'setInitialText', text: initialText });
            }
            return;
        }

        const panel = vscode.window.createWebviewPanel(
            'troubleshootingGenerator',
            'Troubleshooting Generator',
            column || vscode.ViewColumn.One,
            {
                enableScripts: true,
                localResourceRoots: [vscode.Uri.joinPath(extensionUri, 'src', 'ui', 'webview', 'assets')]
            }
        );

        TroubleshootingWebview.currentPanel = new TroubleshootingWebview(panel, extensionUri, initialText);
    }

    public dispose() {
        TroubleshootingWebview.currentPanel = undefined;
        this._panel.dispose();
        while (this._disposables.length) {
            const x = this._disposables.pop();
            if (x) {
                x.dispose();
            }
        }
    }

    private _update() {
        const webview = this._panel.webview;
        const scriptPathOnDisk = vscode.Uri.joinPath(this._extensionUri, 'src', 'ui', 'webview', 'assets', 'script.js');
        const scriptUri = webview.asWebviewUri(scriptPathOnDisk);
        const stylePathOnDisk = vscode.Uri.joinPath(this._extensionUri, 'src', 'ui', 'webview', 'assets', 'style.css');
        const styleUri = webview.asWebviewUri(stylePathOnDisk);

        webview.html = getHtmlContent(webview, scriptUri, styleUri);
    }
}
