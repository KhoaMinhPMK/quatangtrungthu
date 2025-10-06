
function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        backgro    // T    // Tạo     // Tạo 50 lồng đèn bay lên
    createLanterns();

    const finaleDelay = 17000; // Chờ đủ thời gian đèn bay

    setTimeout(() => {
        scene.classList.add('night-only');
        moon.classList.add('center-stage');
        stopFireflies();
    }, finaleDelay);

    console.log('🌙 Chỉ còn bầu trời, mặt trăng và đèn lồng');n
    createLanterns();

    const finaleDelay = 17000; // 50 đèn * 150ms + 15s bay + buffer = ~17s

    setTimeout(() => {
        scene.classList.add('night-only');
        moon.classList.add('center-stage');
        stopFireflies();
    }, finaleDelay);

    console.log('🌙 Chỉ còn bầu trời, mặt trăng và đèn lồng'); lên
    createLanterns();

    const finaleDelay = 17000; // 50 đèn * 150ms + 15s bay + buffer = ~17s

    setTimeout(() => {
        scene.classList.add('night-only');
        moon.classList.add('center-stage');
        stopFireflies();
    }, finaleDelay);     border-radius: 50%;
        box-shadow: 0 0 10px 2px rgba(255, 255, 255, 0.8);
        animation: shoot 2s linear;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 50}%;
    `;
    
    document.querySelector('.sky').appendChild(star);
    
    setTimeout(() => {
        star.remove();
    }, 2000);
}

setInterval(() => {
    if (Math.random() > 0.5) {
        createShootingStar();
    }
}, Math.random() * 5000 + 3000);

const style = document.createElement('style');
style.textContent = `
    @keyframes shoot {
        0% {
            transform: translate(0, 0);
            opacity: 1;
        }
        100% {
            transform: translate(-300px, 300px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

const moon = document.querySelector('.moon');
const scene = document.querySelector('.scene');
const letterCard = document.getElementById('letterCard');
const lanternsContainer = document.getElementById('lanternsContainer');
const fireflyIntervals = [];
let isBlinking = false;

setInterval(() => {
    if (!isBlinking && Math.random() > 0.7) {
        isBlinking = true;
        const eyes = document.querySelectorAll('.eye');
        
        eyes.forEach(eye => {
            eye.style.height = '3px';
            eye.style.transition = 'height 0.1s';
        });
        
        setTimeout(() => {
            eyes.forEach(eye => {
                eye.style.height = '15px';
            });
            isBlinking = false;
        }, 200);
    }
}, 3000);

function createFirefly() {
    const firefly = document.createElement('div');
    const size = 3 + Math.random() * 4; 
    const colors = ['#ffff00', '#ffeb3b', '#ffd700', '#90ee90', '#7fffd4'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const startX = Math.random() * 100;
    const startY = 30 + Math.random() * 40; 
    const duration = 6 + Math.random() * 8; 
    
    firefly.className = 'firefly';
    firefly.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        box-shadow: 0 0 ${size * 4}px ${color}, 0 0 ${size * 2}px ${color};
        left: ${startX}%;
        bottom: ${startY}%;
        opacity: 0;
        z-index: 15;
        pointer-events: none;
    `;

    const moveX = -100 + Math.random() * 200; // -100 đến 100px
    const moveY = -80 + Math.random() * 160; // -80 đến 80px

    firefly.style.animation = `fireflyFloat ${duration}s ease-in-out infinite`;
    firefly.style.setProperty('--moveX', `${moveX}px`);
    firefly.style.setProperty('--moveY', `${moveY}px`);
    
    document.querySelector('.scene').appendChild(firefly);
    
    // Xóa sau khi hoàn thành
    setTimeout(() => {
        firefly.remove();
    }, duration * 1000);
}

// Tạo nhiều đom đóm hơn
function startFireflies() {
    // Táº¡o Ä‘om Ä‘om liÃªn tá»¥c
    const soloInterval = setInterval(() => {
        createFirefly();
    }, 800);

  
    const clusterInterval = setInterval(() => {
        const clusterSize = 3 + Math.floor(Math.random() * 4);
        for (let i = 0; i < clusterSize; i++) {
            setTimeout(() => {
                createFirefly();
            }, i * 200);
        }
    }, 5000);

    fireflyIntervals.push(soloInterval, clusterInterval);
}

function stopFireflies() {
    fireflyIntervals.forEach(intervalId => clearInterval(intervalId));
    fireflyIntervals.length = 0;
    document.querySelectorAll('.firefly').forEach(firefly => firefly.remove());
}

// Báº¯t Ä‘áº§u táº¡o Ä‘om Ä‘Ã³m
startFireflies();

// Animation cho Ä‘om Ä‘Ã³m - nhiá»u kiá»ƒu chuyá»ƒn Ä‘á»™ng
const fireflyStyle = document.createElement('style');
fireflyStyle.textContent = `
    @keyframes fireflyFloat {
        0% {
            transform: translate(0, 0) scale(0);
            opacity: 0;
        }
        5% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        25% {
            transform: translate(var(--moveX), var(--moveY)) scale(1.2);
            opacity: 0.9;
        }
        50% {
            transform: translate(calc(var(--moveX) * 0.5), calc(var(--moveY) * 1.5)) scale(1);
            opacity: 1;
        }
        75% {
            transform: translate(calc(var(--moveX) * -0.3), calc(var(--moveY) * 0.8)) scale(0.8);
            opacity: 0.7;
        }
        90% {
            opacity: 0.5;
        }
        100% {
            transform: translate(calc(var(--moveX) * 1.2), calc(var(--moveY) * 1.2)) scale(0);
            opacity: 0;
        }
    }
    
    .firefly {
        animation-timing-function: cubic-bezier(0.4, 0.0, 0.2, 1);
    }
`;
document.head.appendChild(fireflyStyle);

console.log('ðŸŒ• ChÃºc má»«ng Táº¿t Trung Thu! ðŸ®');
console.log('ðŸ’– Táº·ng em yÃªu cá»§a anh');

// Láº¥y pháº§n tá»­ audio
const backgroundMusic = document.getElementById('backgroundMusic');

// Xá»­ lÃ½ sá»± kiá»‡n click nÃºt báº¯t Ä‘áº§u
document.getElementById('startButton').addEventListener('click', function() {
    // ThÃªm hiá»‡u á»©ng khi click
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 100);
    
    console.log('ðŸŽ‰ Báº¯t Ä‘áº§u hÃ nh trÃ¬nh Trung Thu!');
    
    // Tua qua 2 giÃ¢y Ä‘áº§u vÃ  phÃ¡t nháº¡c ná»n
    backgroundMusic.currentTime = 2;
    backgroundMusic.play().then(() => {
        console.log('ðŸŽµ Nháº¡c ná»n Ä‘ang phÃ¡t (bá» qua 2s Ä‘áº§u)...');
    }).catch(error => {
        console.log('âš ï¸ KhÃ´ng thá»ƒ tá»± Ä‘á»™ng phÃ¡t nháº¡c:', error);
    });
    
    // áº¨n nÃºt báº¯t Ä‘áº§u
    document.querySelector('.message').classList.add('hidden');
    
    // Má»Ÿ rá»™ng scene (táº¡o cáº£m giÃ¡c bay lÃªn trá»i)
    scene.classList.add('expanded');
    
    // Di chuyá»ƒn máº·t trÄƒng vá» giá»¯a vÃ  phÃ³ng to
    setTimeout(() => {
        moon.classList.add('centered');
    }, 100);
    
    // Hiá»ƒn thá»‹ card tin nháº¯n
    setTimeout(() => {
        letterCard.classList.add('show');
    }, 500);
});

// Xá»­ lÃ½ sá»± kiá»‡n click nÃºt Next
document.getElementById('nextButton').addEventListener('click', function() {
    // ThÃªm hiá»‡u á»©ng khi click
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 100);

    console.log('dY?r Tháº¥y Ä‘Ã¨n lá»“ng bay lÃªn trá»i!');

    // áº¨n card tin nháº¯n
    letterCard.classList.add('hide');

    setTimeout(() => {
        letterCard.style.display = 'none';
    }, 900);

    // Táº¡o nhiá»u Ä‘Ã¨n lá»“ng bay lÃªn vá»›i kÃ­ch thÆ°á»›c khÃ¡c nhau
    createLanterns();

    const finaleDelay = 8000; // TÄƒng lÃªn 8 giÃ¢y Ä‘á»ƒ Ä‘Ã¨n bay háº¿t

    setTimeout(() => {
        scene.classList.add('night-only');
        moon.classList.add('center-stage');
        stopFireflies();
    }, finaleDelay);

    setTimeout(() => {
        if (lanternsContainer) {
            lanternsContainer.innerHTML = '';
        }
    }, finaleDelay + 300);

    console.log('dYO Chá»‰ cÃ²n báº§u trá»i, máº·t trÄƒng vÃ  Ä‘Ã¨n lá»“ng');
});


// Táº¡o Ä‘Ã¨n lá»“ng bay lÃªn
function createLanterns() {
    if (!lanternsContainer) {
        return;
    }

    lanternsContainer.innerHTML = '';

    const startTime = performance.now();

    const spawnLantern = () => {
        const elapsed = performance.now() - startTime;
        if (elapsed > 6000) { // Spawn trong 6 giÃ¢y
            return;
        }

        const lantern = document.createElement('div');
        lantern.className = 'lantern';

        const size = 50 + Math.random() * 70;
        lantern.style.width = `${size.toFixed(1)}px`;
        lantern.style.height = `${(size * 1.5).toFixed(1)}px`;
        lantern.style.left = `${(Math.random() * 90 + 5).toFixed(2)}%`;

        const duration = 15; // Bay đúng 15 giây
        lantern.style.animationDuration = `${duration}s`;
        lantern.style.animationDelay = `${(Math.random() * 1).toFixed(2)}s`;

        lantern.style.setProperty('--drift-a', `${(Math.random() * 40 - 20).toFixed(1)}px`);
        lantern.style.setProperty('--drift-b', `${(Math.random() * 30 - 15).toFixed(1)}px`);
        lantern.style.setProperty('--drift-c', `${(Math.random() * 35 - 17).toFixed(1)}px`);
        lantern.style.setProperty('--tilt-a', `${(Math.random() * 6 - 3).toFixed(1)}deg`);
        lantern.style.setProperty('--tilt-b', `${(Math.random() * 6 - 3).toFixed(1)}deg`);
        lantern.style.setProperty('--tilt-c', `${(Math.random() * 4 - 2).toFixed(1)}deg`);

        lanternsContainer.appendChild(lantern);

        setTimeout(() => {
            lantern.remove();
        }, (duration + 1) * 1000); // Xóa sau khi bay qua top

        const nextDelay = 200 + Math.random() * 300; // Spawn cháº­m hÆ¡n
        if (elapsed < 5800) {
            setTimeout(spawnLantern, nextDelay);
        }
    };

    spawnLantern();

    setTimeout(() => {
        lanternsContainer.innerHTML = '';
    }, 8500); // Clear sau 8.5 giÃ¢y
}







