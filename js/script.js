function initCokeBot(elementId, hints) {
    const container = document.getElementById(elementId);
    let currentHintIndex = 0;
    
    container.innerHTML = `
        <div class="coke-bot-container">
            <h3>🥤 CokeBot 9000 Commentary</h3>
            <button id="hint-button-${elementId}" class="coke-button">I'm stuck. Can I have a hint?</button>
            <div id="hint-content-${elementId}" class="hint-content" style="display: none;">
                <p id="hint-text-${elementId}" class="hint-text"></p>
                <div class="hint-controls">
                    <button id="next-button-${elementId}">Next Hint</button>
                    <button id="close-button-${elementId}">Close</button>
                </div>
            </div>
        </div>
    `;

    const hintButton = document.getElementById(`hint-button-${elementId}`);
    const hintContent = document.getElementById(`hint-content-${elementId}`);
    const hintText = document.getElementById(`hint-text-${elementId}`);
    const nextButton = document.getElementById(`next-button-${elementId}`);
    const closeButton = document.getElementById(`close-button-${elementId}`);

    hintButton.onclick = () => {
        hintContent.style.display = 'block';
        hintButton.style.display = 'none';
        currentHintIndex = 0;
        hintText.innerHTML = `"${hints[currentHintIndex]}"`;
        nextButton.style.display = (hints.length > 1) ? 'inline-block' : 'none';
    };

    closeButton.onclick = () => {
        hintContent.style.display = 'none';
        hintButton.style.display = 'block';
    };

    nextButton.onclick = () => {
        currentHintIndex = (currentHintIndex + 1) % hints.length;
        hintText.innerHTML = `"${hints[currentHintIndex]}"`;
        if (currentHintIndex === hints.length - 1) {
            nextButton.style.display = 'none';
        }
    };
}

function initLogicPuzzle(elementId, codeLines, answerKey) {
    const container = document.getElementById(elementId);
    const availableContainer = document.createElement('div');
    const selectedContainer = document.createElement('div');
    const statusMessage = document.createElement('p');

    function checkOrder() {
        const selectedLines = Array.from(selectedContainer.children).map(el => el.textContent);
        
        if (JSON.stringify(selectedLines) === JSON.stringify(answerKey)) {
            statusMessage.innerHTML = '✅ Correct! Logic flows smoothly.';
        } else {
            statusMessage.innerHTML = '❌ Incorrect. Reset and try again!';
        }
    }
}