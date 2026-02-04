import * as vscode from 'vscode';
import { TroubleshootingWebview } from '../ui/webview/index';

export async function generateCommand(context: vscode.ExtensionContext) {
    let initialText = '';

    // 1. Try to get selection from active text editor
    const editor = vscode.window.activeTextEditor;
    if (editor) {
        const selection = editor.selection;
        if (!selection.isEmpty) {
            initialText = editor.document.getText(selection);
        }
    }

    // 2. If no selection, check clipboard?
    // User permission might be needed or it might be annoying if it pastes unrelated stuff.
    // Let's stick to explicit selection or empty for now, 
    // BUT since the user wants to avoid "inputting manually", 
    // we can pass a flag to webview to "try reading clipboard" or do it here.
    // Reading clipboard in extension host:
    if (!initialText) {
         try {
             // Optional: automatically read clipboard if selection is empty.
             // This matches the user's desire for "automation".
             const clipboardText = await vscode.env.clipboard.readText();
             if (clipboardText && clipboardText.length > 0 && clipboardText.length < 10000) { // Safety limit
                 initialText = clipboardText;
             }
         } catch (e) {
             // Ignore clipboard errors
         }
    }

    TroubleshootingWebview.createOrShow(context.extensionUri, initialText);
}
