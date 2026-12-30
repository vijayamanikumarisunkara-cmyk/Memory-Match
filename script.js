
const emojis = [
    "🍎", "🍌", "🍇", "🍊",
    "🍓", "🍉", "🥝", "🍍"
];

let cards = [];
let flippedCards = [];
let moves = 0;
let matchedPairs = 0;
let time = 0;
let timerInterval = null;
let started = false;
let locked = false;

const board = document.getElementById("gameBoard");

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startGame() {
    board.innerHTML = "";

    cards = shuffle([...emojis, ...emojis]);

    cards.forEach((emoji) => {
        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <span class="question">?</span>
            <span class="emoji">${emoji}</span>
        `;

        card.addEventListener("click", () => {
            flipCard(card, emoji);
        });

        board.appendChild(card);
    });
}

function flipCard(card, emoji) {
    if (
        locked ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) return;

    if (!started) {
        started = true;

        timerInterval = setInterval(() => {
            time++;
            document.getElementById("timer").textContent = time;
        }, 1000);
    }

    card.classList.add("flipped");

    flippedCards.push({ card, emoji });

    if (flippedCards.length === 2) {
        moves++;

        document.getElementById("moves").textContent = moves;

        checkMatch();
    }
}

function checkMatch() {
    const [first, second] = flippedCards;

    if (first.emoji === second.emoji) {
        first.card.classList.add("matched");
        second.card.classList.add("matched");

        matchedPairs++;

        document.getElementById("pairs").textContent =
            matchedPairs;

        flippedCards = [];

        if (matchedPairs === 8) {
            clearInterval(timerInterval);

            document.getElementById("message").textContent =
                `🎉 You Won! Time: ${time}s | Moves: ${moves}`;
        }

    } else {
        locked = true;

        setTimeout(() => {
            first.card.classList.remove("flipped");
            second.card.classList.remove("flipped");

            flippedCards = [];
            locked = false;
        }, 1000);
    }
}

function restartGame() {
    clearInterval(timerInterval);

    moves = 0;
    matchedPairs = 0;
    time = 0;
    started = false;
    locked = false;
    flippedCards = [];

    document.getElementById("moves").textContent = 0;
    document.getElementById("pairs").textContent = 0;
    document.getElementById("timer").textContent = 0;
    document.getElementById("message").textContent = "";

    startGame();
}

startGame();
