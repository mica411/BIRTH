function goToLetters() {
    // Navigate to a specific URL
    window.location.href = "letters.html";
}
function goToHome() {
    // Navigate to a specific URL
    window.location.href = "index.html";
}
function goToGifts() {
    // Navigate to a specific URL
    window.location.href = "gifts.html";
}

function goForward() {
    // Uses the browser's history to go forward one step
    window.history.forward();
}

// Get all cards and buttons
const cards = document.querySelectorAll('.card');
const nextButtons = document.querySelectorAll('.next-btn');
const backButtons = document.querySelectorAll('.back-btn');

// Function to show a specific card
function showCard(index) {
    cards.forEach(card => card.classList.remove('active'));
    if (cards[index]) {
        cards[index].classList.add('active');
    }
}

// Function to go to the next card
function goToNextCard(e) {
    // Stop event from bubbling up to the card if a button was clicked
    if (e.target.tagName === 'BUTTON') {
        e.stopPropagation(); 
    }
    const currentCard = e.currentTarget.closest('.card');
    const currentIndex = Array.from(cards).indexOf(currentCard);
    const nextIndex = currentIndex + 1;
    if (nextIndex < cards.length) {
        showCard(nextIndex);
    }
}

// Function to go to the previous card
function goToPreviousCard(e) {
     if (e.target.tagName === 'BUTTON') {
        e.stopPropagation(); 
    }
    const currentCard = e.currentTarget.closest('.card');
    const currentIndex = Array.from(cards).indexOf(currentCard);
    const prevIndex = currentIndex - 1;
    if (prevIndex >= 0) {
        showCard(prevIndex);
    }
}

// Add event listeners
// For clicking the entire card
cards.forEach(card => {
    card.addEventListener('click', goToNextCard);
});

// For clicking the specific buttons inside the cards
nextButtons.forEach(button => {
    button.addEventListener('click', goToNextCard);
});

backButtons.forEach(button => {
    button.addEventListener('click', goToPreviousCard);
});

// Initially show the first card
showCard(0);

// Get the button element by its ID
//const back = document.getElementById('back');
//back.addEventListener('click', function() {
 // window.location.href = 'index.html';
//});

// Add an event listener to the button
//const lettersButton = document.getElementById('letters-button');
//lettersButton.addEventListener('click', function() {
 // window.location.href = 'letters.html';
//});

// Set the countdown end date and time
const targetDate = new Date("April 11, 2026 18:29:59").getTime();

// Update the countdown every second
const countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const timeLeft = targetDate - now;

    // Calculate days, hours, minutes, and seconds
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    // Display the result in the countdown div
    document.getElementById("countdown").innerHTML = 
        `${days}d ${hours}h ${minutes}m ${seconds}s`;

    // Check if the countdown has ended
    if (timeLeft < 0) {
        clearInterval(countdownInterval);
        document.getElementById("countdown").innerHTML = "The event has started!";
    }
}, 1000);