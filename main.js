
function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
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

    const moveX = -100 + Math.random() * 200;
    const moveY = -80 + Math.random() * 160;

    firefly.style.animation = `fireflyFloat ${duration}s ease-in-out infinite`;
    firefly.style.setProperty('--moveX', `${moveX}px`);
    firefly.style.setProperty('--moveY', `${moveY}px`);
    
    document.querySelector('.scene').appendChild(firefly);
    
    setTimeout(() => {
        firefly.remove();
    }, duration * 1000);
}

function startFireflies() {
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

startFireflies();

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

console.log('🌕 Chúc mừng Tết Trung Thu! 🏮');


const backgroundMusic = document.getElementById('backgroundMusic');

document.getElementById('startButton').addEventListener('click', function() {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 100);
    
    console.log('🎉 Bắt đầu hành trình Trung Thu!');
    
    backgroundMusic.currentTime = 2;
    backgroundMusic.play().then(() => {
        console.log('🎵 Nhạc nền đang phát...');
    }).catch(error => {
        console.log('⚠️ Không thể tự động phát nhạc:', error);
    });
    
    document.querySelector('.message').classList.add('hidden');
    scene.classList.add('expanded');
    
    setTimeout(() => {
        moon.classList.add('centered');
    }, 100);
    
    setTimeout(() => {
        letterCard.classList.add('show');
    }, 500);
});

document.getElementById('nextButton').addEventListener('click', function() {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 100);

    console.log('🏮 Thấy đèn lồng bay lên trời!');

    letterCard.classList.add('hide');

    setTimeout(() => {
        letterCard.style.display = 'none';
    }, 900);

    createLanterns();

    setTimeout(() => {
        scene.classList.add('night-only');
        moon.classList.add('center-stage');
        stopFireflies();
    }, 17000);

    // Hiển thị các thông điệp sau khi đèn bay hết
    showMessages();
});

// Tạo 15 lồng đèn bay lên - KHÔNG tự động xóa
function createLanterns() {
    if (!lanternsContainer) {
        return;
    }

    lanternsContainer.innerHTML = '';

    const totalLanterns = 15;
    const duration = 15;

    for (let i = 0; i < totalLanterns; i++) {
        setTimeout(() => {
            const lantern = document.createElement('div');
            lantern.className = 'lantern';

            const size = 50 + Math.random() * 70;
            lantern.style.width = `${size.toFixed(1)}px`;
            lantern.style.height = `${(size * 1.5).toFixed(1)}px`;
            
            // Random vị trí spawn trong phạm vi 5-95%
            lantern.style.left = `${(5 + Math.random() * 90).toFixed(2)}%`;

            lantern.style.animationDuration = `${duration}s`;
            lantern.style.animationDelay = '0s';

            lantern.style.setProperty('--drift-a', `${(Math.random() * 40 - 20).toFixed(1)}px`);
            lantern.style.setProperty('--drift-b', `${(Math.random() * 30 - 15).toFixed(1)}px`);
            lantern.style.setProperty('--drift-c', `${(Math.random() * 35 - 17).toFixed(1)}px`);
            lantern.style.setProperty('--tilt-a', `${(Math.random() * 6 - 3).toFixed(1)}deg`);
            lantern.style.setProperty('--tilt-b', `${(Math.random() * 6 - 3).toFixed(1)}deg`);
            lantern.style.setProperty('--tilt-c', `${(Math.random() * 4 - 2).toFixed(1)}deg`);

            lanternsContainer.appendChild(lantern);
        }, i * 1200); // Tăng từ 500ms lên 800ms để giãn ra
    }
}

// Hiển thị các thông điệp tuần tự
function showMessages() {
    const messageContainer = document.createElement('div');
    messageContainer.id = 'finalMessages';
    messageContainer.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 100;
        text-align: center;
        opacity: 0;
        transition: opacity 1s ease;
    `;
    document.body.appendChild(messageContainer);

    const messages = [
        { text: "Cũm có web lồng đèn như ngta rùi he", duration: 4000 }, // 4s cho câu đầu
        { text: "Chúc My luôn xinh đẹppp, học giỏiii", duration: 4000 }, // 4s cho câu 2
        { text: "Đặc biệt là", duration: 3000 }, // 3s
        { text: "Tối nay phải đi ngủ sớmmm", duration: 3000 } // 3s
    ];

    let currentIndex = 0;

    function showNextMessage() {
        if (currentIndex >= messages.length) {
            setTimeout(() => {
                messageContainer.style.opacity = '0';
                setTimeout(() => {
                    messageContainer.remove();
                    showFinalMessage();
                }, 800);
            }, 2000); // Giảm từ 3000 xuống 2000ms
            return;
        }

        const message = messages[currentIndex];
        messageContainer.innerHTML = `
            <div style="
                font-size: clamp(1.2rem, 3.5vw, 2.5rem);
                color: #ffd700;
                text-shadow: 
                    0 0 20px rgba(255, 215, 0, 0.8),
                    0 0 40px rgba(255, 215, 0, 0.6),
                    2px 2px 4px rgba(0, 0, 0, 0.8);
                font-weight: bold;
                letter-spacing: clamp(1px, 0.5vw, 2px);
                padding: clamp(15px, 4vw, 30px);
                background: rgba(0, 0, 0, 0.3);
                border-radius: 20px;
                backdrop-filter: blur(10px);
                word-wrap: break-word;
                line-height: 1.5;
            ">${message.text}</div>
        `;

        setTimeout(() => {
            messageContainer.style.opacity = '1';
        }, 100);

        setTimeout(() => {
            messageContainer.style.opacity = '0';
            setTimeout(() => {
                currentIndex++;
                showNextMessage();
            }, 1000);
        }, message.duration);
    }

    setTimeout(() => {
        showNextMessage();
    }, 20000);
}

// Hiển thị dòng chữ cuối cùng đẹp
function showFinalMessage() {
    console.log('✨ Hiển thị dòng chữ cuối cùng...');
    
    const finalContainer = document.createElement('div');
    finalContainer.id = 'finalGlowText';
    finalContainer.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 100;
        text-align: center;
        opacity: 0;
        transition: opacity 2s ease;
        width: 90%;
        max-width: 900px;
        padding: 0 20px;
        box-sizing: border-box;
    `;
    
    finalContainer.innerHTML = `
        <div style="
            font-size: clamp(1.5rem, 5vw, 4rem);
            color: #ffd700;
            text-shadow: 
                0 0 30px rgba(255, 215, 0, 1),
                0 0 60px rgba(255, 215, 0, 0.8),
                0 0 90px rgba(255, 215, 0, 0.6),
                0 0 120px rgba(255, 200, 0, 0.4),
                3px 3px 6px rgba(0, 0, 0, 0.8);
            font-weight: bold;
            letter-spacing: clamp(1px, 0.8vw, 5px);
            padding: clamp(20px, 5vw, 50px);
            background: linear-gradient(135deg, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.3));
            border-radius: 30px;
            backdrop-filter: blur(15px);
            border: 2px solid rgba(255, 215, 0, 0.3);
            animation: glowPulse 3s ease-in-out infinite;
            word-wrap: break-word;
            line-height: 1.4;
        ">Trung thu vui vẻ nhéee ✨🌙</div>
    `;
    
    document.body.appendChild(finalContainer);
    
    // Thêm animation glow
    const glowStyle = document.createElement('style');
    glowStyle.textContent = `
        @keyframes glowPulse {
            0%, 100% {
                text-shadow: 
                    0 0 30px rgba(255, 215, 0, 1),
                    0 0 60px rgba(255, 215, 0, 0.8),
                    0 0 90px rgba(255, 215, 0, 0.6),
                    0 0 120px rgba(255, 200, 0, 0.4),
                    3px 3px 6px rgba(0, 0, 0, 0.8);
                transform: scale(1);
            }
            50% {
                text-shadow: 
                    0 0 40px rgba(255, 215, 0, 1),
                    0 0 80px rgba(255, 215, 0, 0.9),
                    0 0 120px rgba(255, 215, 0, 0.7),
                    0 0 160px rgba(255, 200, 0, 0.5),
                    3px 3px 6px rgba(0, 0, 0, 0.8);
                transform: scale(1.02);
            }
        }
    `;
    document.head.appendChild(glowStyle);
    
    setTimeout(() => {
        finalContainer.style.opacity = '1';
    }, 100);
}
