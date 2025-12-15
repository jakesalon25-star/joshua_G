let flashcards = [
    {front: "What is the capital of France?", back: "Paris", mastered: false},
    {front: "H2O is the chemical formula for?", back: "Water", mastered: false},
    {front: "Who wrote '1984'?", back: "George Orwell", mastered: false}
];

let currentCard = 0;
let filter = 'all';

const flashcardEl = document.getElementById('flashcard');
const frontEl = document.getElementById('card-front');
const backEl = document.getElementById('card-back');
const flipBtn = document.getElementById('flip-btn');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const filterSelect = document.getElementById('filter-select');
const progressText = document.getElementById('progress-text');

function getFilteredCards() {
    if(filter === 'all') return flashcards;
    return flashcards.filter(card => filter === 'mastered' ? card.mastered : !card.mastered);
}

function renderCard() {
    const filtered = getFilteredCards();
    if(filtered.length === 0) {
        frontEl.textContent = "No cards!";
        backEl.textContent = "";
        return;
    }
    if(currentCard >= filtered.length) currentCard = 0;

    const card = filtered[currentCard];
    frontEl.textContent = card.front;
    backEl.textContent = card.back;

    flashcardEl.classList.remove('flipped');

    updateProgress();
}

function updateProgress() {
    const masteredCount = flashcards.filter(c => c.mastered).length;
    progressText.textContent = `${masteredCount} / ${flashcards.length} Mastered`;
}

flipBtn.addEventListener('click', () => {
    flashcardEl.classList.toggle('flipped');
    const filtered = getFilteredCards();
    const card = filtered[currentCard];
    card.mastered = true;
    updateProgress();
});

nextBtn.addEventListener('click', () => {
    currentCard++;
    renderCard();
});

prevBtn.addEventListener('click', () => {
    currentCard--;
    renderCard();
});

filterSelect.addEventListener('change', () => {
    filter = filterSelect.value;
    currentCard = 0;
    renderCard();
});

document.getElementById('add-btn').addEventListener('click', () => {
    const front = document.getElementById('new-front').value.trim();
    const back = document.getElementById('new-back').value.trim();
    if(front && back) {
        flashcards.push({front, back, mastered: false});
        document.getElementById('new-front').value = '';
        document.getElementById('new-back').value = '';
        renderCard();
    }
});

flashcardEl.addEventListener('click', () => {
    flipBtn.click();
});

// Auto cycle every 12s
setInterval(() => {
    currentCard++;
    renderCard();
}, 12000);

renderCard();
