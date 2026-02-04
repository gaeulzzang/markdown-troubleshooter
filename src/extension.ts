import * as vscode from 'vscode';
import { generateCommand } from './commands/generate';

export function activate(context: vscode.ExtensionContext) {
    console.log('Congratulations, your extension "markdown-troubleshooter" is now active!');

    const disposable = vscode.commands.registerCommand(
        'markdown-troubleshooter.generate',
        () => generateCommand(context)
    );

    context.subscriptions.push(disposable);
}

export function deactivate() {}
