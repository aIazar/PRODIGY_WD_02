let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCount = 0;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapList = document.getElementById('lapList');

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updateDisplay() {
    const currentTime = Date.now();
    const elapsed = elapsedTime + (currentTime - startTime);
    display.textContent = formatTime(elapsed);
}

function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);
        isRunning = true;
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        lapBtn.disabled = false;
    }
}

function pause() {
    if (isRunning) {
        clearInterval(timerInterval);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        lapBtn.disabled = true;
    }
}

function reset() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    startTime = 0;
    isRunning = false;
    display.textContent = '00:00:00';
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    lapList.innerHTML = '';
    lapCount = 0;
}

function lap() {
    if (isRunning) {
        lapCount++;
        const currentTime = Date.now();
        const elapsed = elapsedTime + (currentTime - startTime);
        const lapTime = formatTime(elapsed);
        
        const li = document.createElement('li');
        const lapNumber = document.createElement('span');
        lapNumber.textContent = `Lap ${lapCount}`;
        const lapTimeSpan = document.createElement('span');
        lapTimeSpan.textContent = lapTime;
        
        li.appendChild(lapNumber);
        li.appendChild(lapTimeSpan);
        lapList.insertBefore(li, lapList.firstChild);
    }
}

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);

