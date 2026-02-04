import * as vscode from 'vscode';
import { TroubleshootingData } from '../types';
import { generateSystemPrompt, generateUserPrompt } from './prompt';

export async function generateTroubleshooting(userInput: string, token: vscode.CancellationToken): Promise<TroubleshootingData> {
    // 1. Select the chat model (Copilot or others)
    const models = await vscode.lm.selectChatModels({ family: 'gpt-4' }); // Prefer GPT-4 class if available
    let model = models[0];
    
    if (!model) {
         // Fallback to any available model
        const anyModels = await vscode.lm.selectChatModels();
        model = anyModels[0];
    }

    if (!model) {
        throw new Error("No language model found. Please ensure GitHub Copilot Chat is installed and active.");
    }

    // 2. Construct messages
    const messages = [
        vscode.LanguageModelChatMessage.User(generateSystemPrompt()),
        vscode.LanguageModelChatMessage.User(generateUserPrompt(userInput))
    ];

    // 3. Send request
    const chatRequest = await model.sendRequest(messages, {}, token);
    
    // 4. Stream and accumulate response
    let text = '';
    for await (const fragment of chatRequest.text) {
        text += fragment;
    }

    // 5. Parse JSON
    try {
        // Clean up potential markdown code blocks if the AI adds them despite instructions
        const cleanText = text.replace(/```json\n?|```/g, '').trim();
        const data = JSON.parse(cleanText) as TroubleshootingData;
        return data;
    } catch (error) {
        console.error("Failed to parse AI response:", text);
        throw new Error("AI response was not valid JSON. Raw: " + text.substring(0, 100) + "...");
    }
}
