import { TroubleshootingData } from '../types';

export function generateMarkdown(data: TroubleshootingData): string {
    return `
# ${data.title}

## 1. 들어가며 📚 (Overview)
${data.overview}

## 2. 문제 발생! 🚨 (Problem)
${data.problem}

## 3. 시도해본 것들 & 원인 분석 🔍 (Process)
${data.process}

## 4. 해결 방법 ✨ (Solution)
${data.solution}

## 5. 배운 점 & 마치며 💡 (Lessons Learned)
${data.lessons}
    `.trim();
}
