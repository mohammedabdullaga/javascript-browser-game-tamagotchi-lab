/*-------------------------------- Constants --------------------------------*/
const state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0
}

let timer
let gameOver = false

/*------------------------ Cached Element References ------------------------*/
const boredomStateEl = document.querySelector('#boredom-stat')
const hungerStateEl = document.querySelector('#hunger-stat')
const sleepinessStateEl = document.querySelector('#sleepiness-stat')

const playButton = document.querySelector('#play')
const feedButton = document.querySelector('#feed')
const sleepButton = document.querySelector('#sleep')

const gameMessageEl = document.querySelector('#message')
const resetButtonEl = document.querySelector('#restart')

/*-------------------------------- Functions --------------------------------*/
function init() {
    console.log('Game started')

    gameMessageEl.classList.add('hidden')
    resetButtonEl.classList.add('hidden')

    state.boredom = 0
    state.hunger = 0
    state.sleepiness = 0

    gameOver = false

    timer = setInterval(runGame, 2500)

    render()
}
init()

function randomIncrease() {
    return Math.floor(Math.random() * 4)
}

function updateStates() {
    state.boredom += randomIncrease()
    state.hunger += randomIncrease()
    state.sleepiness += randomIncrease()
}

function render() {
    boredomStateEl.textContent = state.boredom
    hungerStateEl.textContent = state.hunger
    sleepinessStateEl.textContent = state.sleepiness

    if (gameOver) {
        clearInterval(timer)
        gameMessageEl.classList.remove('hidden')
        resetButtonEl.classList.remove('hidden')
    }
}

function runGame() {
    updateStates()
    checkGameOver()
    render()
}

function checkGameOver() {
    if (state.boredom >= 10 || state.hunger >= 10 || state.sleepiness >= 10) {
        gameOver = true
    }
}

function handlePlay() {
    state.boredom = 0
    render()
}

function handleFeed() {
    state.hunger = 0
    render()
}

function handleSleep() {
    state.sleepiness = 0
    render()
}

/*----------------------------- Event Listeners -----------------------------*/
playButton.addEventListener('click', handlePlay)
feedButton.addEventListener('click', handleFeed)
sleepButton.addEventListener('click', handleSleep)
resetButtonEl.addEventListener('click', init)
