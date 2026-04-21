let score = 0;
let lives = 3;
let currentLevel = 1;
let isGameOver = false;
let lastX = -1;
let lastY = -1;

const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const levelDisplay = document.getElementById('level-display');
const gameArea = document.getElementById('game-area');
const target = document.getElementById('target');
const gameOverScreen = document.getElementById('game-over');
const finalScoreDisplay = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

function updateLevel() {
    let newLevel = 1;
    
    if (score >= 10) {
        newLevel = 3;
    } else if (score >= 5) {
        newLevel = 2;
    }

    if (newLevel !== currentLevel) {
        currentLevel = newLevel;
        levelDisplay.textContent = currentLevel;
        
        target.className = '';
        target.classList.add(`target-lvl-${currentLevel}`);
    }
}

function moveTarget() {
    const maxX = gameArea.clientWidth - target.clientWidth;
    const maxY = gameArea.clientHeight - target.clientHeight;
    
    let newX, newY;
    
    do {
        newX = Math.floor(Math.random() * maxX);
        newY = Math.floor(Math.random() * maxY);
    } while (Math.abs(newX - lastX) < 80 && Math.abs(newY - lastY) < 80);
    
    lastX = newX;
    lastY = newY;
    
    target.style.left = newX + 'px';
    target.style.top = newY + 'px';
}

function handleTargetClick(event) {
    if (isGameOver) return;
    
    event.stopPropagation();
    
    score++;
    scoreDisplay.textContent = score;
    
    updateLevel();
    moveTarget();
}

function handleGameAreaClick() {
    if (isGameOver) return;
    
    lives--;
    livesDisplay.textContent = lives;
    
    if (lives <= 0) {
        endGame();
    }
}

function endGame() {
    isGameOver = true;
    target.style.display = 'none';
    gameOverScreen.style.display = 'flex';
    finalScoreDisplay.textContent = score;
}

function restartGame(event) {
    event.stopPropagation();
    
    score = 0;
    lives = 3;
    currentLevel = 1;
    isGameOver = false;
    
    scoreDisplay.textContent = score;
    livesDisplay.textContent = lives;
    levelDisplay.textContent = currentLevel;
    
    target.className = '';
    target.classList.add('target-lvl-1');
    target.style.display = 'block';
    
    gameOverScreen.style.display = 'none';
    moveTarget();
}

target.addEventListener('mousedown', handleTargetClick);
gameArea.addEventListener('mousedown', handleGameAreaClick);
restartBtn.addEventListener('click', restartGame);
restartBtn.addEventListener('mousedown', (e) => e.stopPropagation());

window.addEventListener('load', moveTarget);
window.addEventListener('resize', moveTarget);