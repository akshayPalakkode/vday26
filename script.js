let currentPage = 'page-0';

function goToPage(id) {
    document.getElementById(currentPage).classList.add('hidden');
    currentPage = 'page-' + id;
    document.getElementById(currentPage).classList.remove('hidden');
}

function handleNo() {
    goToPage('sure');
}

function handleYes() {
    goToPage('final');
    createConfetti();
}

function handleSureYes() {
    goToPage('stuck');
}

function handleSureNo() {
    goToPage('question');
}

function handleFinalYes() {
    goToPage('final');
    createConfetti();
}

function createConfetti() {
    const colors = ['#ff6b6b', '#ff69b4', '#feca57', '#ee5a6f', '#f093fb'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.zIndex = '1000';
            confetti.style.animation = 'confettiFall 3s linear forwards';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
