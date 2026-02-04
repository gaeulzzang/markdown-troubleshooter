// Script for Troubleshooting Generator
(function() {
    const vscode = acquireVsCodeApi();
    
    // UI Elements
    const generateBtn = document.getElementById('generateBtn');
    const userInput = document.getElementById('userInput');
    const loadingDiv = document.getElementById('loading');
    const resultSection = document.getElementById('resultSection');
    const inputSection = document.getElementById('inputSection');
    
    // Result Fields
    const titleInput = document.getElementById('title');
    const overviewInput = document.getElementById('overview');
    const problemInput = document.getElementById('problem');
    const processInput = document.getElementById('process');
    const solutionInput = document.getElementById('solution');
    const lessonsInput = document.getElementById('lessons');

    // Action Buttons
    const regenerateBtn = document.getElementById('regenerateBtn');
    const copyMarkdownBtn = document.getElementById('copyMarkdownBtn');

    // State
    let isGenerating = false;

    // --- Event Listeners ---

    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            const text = userInput.value;
            if (!text || isGenerating) {
                return;
            }

            setLoading(true);
            vscode.postMessage({
                command: 'generate',
                text: text
            });
        });
    }

    if (regenerateBtn) {
        regenerateBtn.addEventListener('click', () => {
             // Reset UI to initial state
             resultSection.classList.add('hidden');
             inputSection.classList.remove('hidden');
             window.scrollTo(0, 0);
        });
    }

    if (copyMarkdownBtn) {
        copyMarkdownBtn.addEventListener('click', () => {
            // Collect edited data
            const data = {
                title: titleInput.value,
                overview: overviewInput.value,
                problem: problemInput.value,
                process: processInput.value,
                solution: solutionInput.value,
                lessons: lessonsInput.value
            };

            vscode.postMessage({
                command: 'copy',
                data: data
            });
        });
    }

    // --- Message Handling ---

    window.addEventListener('message', event => {
        const message = event.data;
        
        switch (message.command) {
            case 'setInitialText':
                if (userInput && message.text) {
                    userInput.value = message.text;
                }
                break;

            case 'showResult':
                setLoading(false);
                if (message.data) {
                    populateResult(message.data);
                    resultSection.classList.remove('hidden');
                    // Scroll to result
                    resultSection.scrollIntoView({ behavior: 'smooth' });
                }
                break;
            
            case 'error':
                setLoading(false);
                // Can show error toast in UI
                console.error(message.error);
                break;
        }
    });

    // Notify extension that webview is ready
    vscode.postMessage({ command: 'webviewLoaded' });

    // --- Helpers ---

    function setLoading(loading) {
        isGenerating = loading;
        if (loading) {
            loadingDiv.classList.remove('hidden');
            generateBtn.disabled = true;
        } else {
            loadingDiv.classList.add('hidden');
            generateBtn.disabled = false;
        }
    }

    function populateResult(data) {
        titleInput.value = data.title || '';
        overviewInput.value = data.overview || '';
        problemInput.value = data.problem || '';
        processInput.value = data.process || '';
        solutionInput.value = data.solution || '';
        lessonsInput.value = data.lessons || '';
    }

})();
