
const passwordField = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const message = document.getElementById("message");

lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value;
});

function randomIndex(max) {
    const limit = Math.floor(4294967296 / max) * max;
    const array = new Uint32Array(1);

    do {
        crypto.getRandomValues(array);
    } while (array[0] >= limit);

    return array[0] % max;
}

function generatePassword() {
    const length = Number(lengthSlider.value);

    const groups = [];

    if (document.getElementById("uppercase").checked)
        groups.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");

    if (document.getElementById("lowercase").checked)
        groups.push("abcdefghijklmnopqrstuvwxyz");

    if (document.getElementById("numbers").checked)
        groups.push("0123456789");

    if (document.getElementById("symbols").checked)
        groups.push("!@#$%^&*()_+-=[]{}");

    if (groups.length === 0) {
        message.textContent = "Select at least one option!";
        return;
    }

    if (length < groups.length) {
        message.textContent = "Increase length to match selected options!";
        return;
    }

    let password = "";

    // Include at least one character from every selected group
    groups.forEach(group => {
        password += group[randomIndex(group.length)];
    });

    const allCharacters = groups.join("");

    // Fill remaining password length
    while (password.length < length) {
        password += allCharacters[randomIndex(allCharacters.length)];
    }

    // Securely shuffle characters
    const chars = Array.from(password);

    for (let i = chars.length - 1; i > 0; i--) {
        const j = randomIndex(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    passwordField.value = chars.join("");
    message.textContent = "Password generated successfully!";
}

document.getElementById("generateBtn")
    .addEventListener("click", generatePassword);

document.getElementById("copyBtn")
    .addEventListener("click", async () => {
        if (!passwordField.value) {
            message.textContent = "Generate a password first!";
            return;
        }

        try {
            await navigator.clipboard.writeText(passwordField.value);
            message.textContent = "Password copied!";
        } catch {
            message.textContent = "Copy unavailable. Select and copy manually.";
        }
    });

generatePassword();
