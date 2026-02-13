
const diceImage = document.getElementById('diceImage');
const rollBtn = document.getElementById('rollBtn');
const result = document.getElementById('result');

// Dice images array (use appropriate extension based on file)
const diceImages = [
    'images/dice1.png',
    'images/dice2.png',
    'images/dice3.png',
    'images/dice4.png',
    'images/dice5.png',
    'images/dice6.png'
];

// Roll dice function
function rollDice() {
    // Disable button during roll
    rollBtn.disabled = true;

    // Add rolling animation
    diceImage.classList.add('rolling');

    // Generate random number (1-6)
    const randomNum = Math.floor(Math.random() * 6) + 1;

    // Update dice image and result after animation completes
    setTimeout(() => {
        // Update dice image (array is 0-indexed, so subtract 1)
        diceImage.src = diceImages[randomNum - 1];

        // Update result text
        result.textContent = `You rolled: ${randomNum}`;

        // Remove animation class
        diceImage.classList.remove('rolling');

        // Re-enable button
        rollBtn.disabled = false;
    }, 500); // Match animation duration in CSS (0.5s = 500ms)
}

// Add event listener to button
rollBtn.addEventListener('click', rollDice);

// Optional: Roll on spacebar press
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space' && !rollBtn.disabled) {
        event.preventDefault();
        rollDice();
    }
});
