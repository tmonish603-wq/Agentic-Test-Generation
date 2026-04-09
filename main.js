import { demoData } from './js/data/demos.js';
import { getUnitTestsMock, getIntegrationTestsMock, getEdgeCaseTestsMock } from './js/core/generator.js';
import { setupInteractions, animateCoverage } from './js/ui/interactions.js';

document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const codeInput = document.getElementById('code-input');
    const btnText = generateBtn.querySelector('.btn-text');
    const spinner = generateBtn.querySelector('.spinner');
    
    const problemInput = document.getElementById('problem-statement');
    const metricsSummary = document.getElementById('metrics-summary');
    const coverageCircle = document.querySelector('.metric-circle .circle');
    const coverageText = document.querySelector('.percentage');
    const tabContents = document.querySelectorAll('.tab-content');

    // Setup initial event listeners for UI (tabs)
    setupInteractions();

    // Setup Capability Card Demos
    const capabilityCards = document.querySelectorAll('.capability-card');
    capabilityCards.forEach(card => {
        card.addEventListener('click', () => {
            const demoId = card.getAttribute('data-demo');
            if (demoData[demoId]) {
                problemInput.value = demoData[demoId].context;
                codeInput.value = demoData[demoId].code;
                
                document.querySelector('.workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
                codeInput.style.transition = 'border-color 0.3s ease';
                codeInput.style.borderColor = 'var(--accent-primary)';
                setTimeout(() => { codeInput.style.borderColor = 'rgba(255, 255, 255, 0.1)'; }, 1000);
            }
        });
    });

    // Handle Mock Generation
    generateBtn.addEventListener('click', () => {
        const code = codeInput.value.trim();
        if (!code) {
            alert('Please paste some code to generate tests.');
            return;
        }

        generateBtn.disabled = true;
        btnText.textContent = 'Validating advanced settings...';
        spinner.classList.remove('hidden');

        // Reset UI states
        tabContents.forEach(c => {
            const placeholder = c.querySelector('.placeholder-state');
            const results = c.querySelector('.results-content');
            if (placeholder) placeholder.classList.remove('hidden');
            if (results) results.classList.add('hidden');
        });
        
        metricsSummary.classList.add('hidden');
        coverageCircle.style.strokeDasharray = '0, 100';
        coverageText.textContent = '0%';

        // Simulate multi-stage progress
        setTimeout(() => { btnText.textContent = 'Constructing syntax tree...'; }, 800);
        setTimeout(() => { btnText.textContent = 'Crafting assertions...'; }, 1600);
        
        setTimeout(() => {
            generateBtn.disabled = false;
            btnText.textContent = 'Generate Test Suite';
            spinner.classList.add('hidden');
            
            // Pass input code to the generator module
            document.getElementById('unit-code-output').textContent = getUnitTestsMock(code);
            document.getElementById('integration-code-output').textContent = getIntegrationTestsMock();
            document.getElementById('edge-code-output').textContent = getEdgeCaseTestsMock();
            
            // Show outputs
            tabContents.forEach(c => {
                const placeholder = c.querySelector('.placeholder-state');
                const results = c.querySelector('.results-content');
                if (placeholder) placeholder.classList.add('hidden');
                if (results) results.classList.remove('hidden');
            });
            
            // Trigger Coverage Graph UI
            animateCoverage(metricsSummary, coverageCircle, coverageText, code.length);

        }, 2600);
    });
});
