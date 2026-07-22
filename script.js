// Generate a random number only once
const randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;
const maxAttempts = 5;

const form = document.querySelector("form");
const guessInput = document.getElementById("guess");
const button = document.querySelector("button");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const guess = Number(guessInput.value);

    if (!guess) return;

    attempts++;

    document.getElementById("attempt").innerHTML =
        `Attempt: ${attempts}/${maxAttempts}`;
    if (guess === randomNumber) {
        document.getElementById("icon").innerHTML = "🎉";
        document.getElementById("result").innerHTML =
            `Congratulations! You guessed the correct number (${randomNumber}) in ${attempts} attempt(s).`;
        document.getElementById("hint").innerHTML = "";
        guessInput.disabled = true;
        button.disabled = true;
        return;
    }
    document.getElementById("icon").innerHTML = "😢";
    if (guess > randomNumber) {
        document.getElementById("result").innerHTML = "Wrong Guess!";
        document.getElementById("hint").innerHTML =
            "Hint: Try a lower number.";
    } else {
        document.getElementById("result").innerHTML = "Wrong Guess!";
        document.getElementById("hint").innerHTML =
            "Hint: Try a higher number.";
    }
    if (attempts >= maxAttempts) {
        alert(`Game Over!\n\nThe correct number was ${randomNumber}.`);
        document.getElementById("icon").innerHTML = "❌";
        document.getElementById("result").innerHTML =
            `Game Over! The correct number was ${randomNumber}.`;
        document.getElementById("hint").innerHTML = "";
        guessInput.disabled = true;
        button.disabled = true;
    }
    guessInput.value = "";
    guessInput.focus();
});