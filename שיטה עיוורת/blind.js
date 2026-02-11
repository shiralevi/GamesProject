// רשימת המילים
const myWords = ["תפוח", "בננה", "תפוז", "אשכולית", "אפרסק", "אגס", "דובדבן", "קיווי", "אננס", "מנגו"];

// פונקציה להגרלת מילה
function generateRandomWord(words) {
    const randomIndex = Math.floor(Math.random() * words.length);
    const selectedWord = words[randomIndex];
    document.getElementById("wordInput").value = selectedWord; // לשמור את המילה המוגרלת
    document.getElementById("shownWordLabel").textContent = `המילה שהוגרלה: ${selectedWord}`;
    document.getElementById("feedback").textContent = ""; // לנקות משוב קודם
    document.getElementById("wordDisplay").innerHTML = ""; // לנקות תצוגת המילה
}

// פונקציה לבדוק אם המילה נכונה
function checkWord(inputWord, generatedWord) {
    const wordDisplay = document.getElementById("wordDisplay");
    wordDisplay.innerHTML = ""; // ניקוי תצוגת המילה

    let correctCount = 0;

    // לבדוק כל אות
    for (let i = 0; i < inputWord.length; i++) {
        const letterSpan = document.createElement("span");
        letterSpan.textContent = inputWord[i];

        if (i < generatedWord.length) {
            if (inputWord[i] === generatedWord[i]) {
                letterSpan.style.color = "green";
                correctCount++;
            } else {
                letterSpan.style.color = "red";
            }
        } else {
            letterSpan.style.color = "red"; // במקרה שהמילה קצרה
        }

        wordDisplay.appendChild(letterSpan);
    }

    // חישוב אחוזי הצלחה
    const totalLetters = generatedWord.length;
    const successRate = ((correctCount / totalLetters) * 100).toFixed(2);
    document.getElementById("feedback").textContent = `נכון: ${correctCount} מתוך ${totalLetters} (${successRate}%)`;
}

// פונקציה לעדכון התצוגה
function updateDisplay() {
    const inputWord = document.getElementById("input").value;
    const generatedWord = document.getElementById("wordInput").value;

    // בדוק רק אם יש מילה שהוגרלה
    if (generatedWord) {
        checkWord(inputWord, generatedWord);
    }
}

// יצירת האלמנטים דינמית
document.addEventListener("DOMContentLoaded", () => {
    const h1 = document.createElement("h1");
    h1.textContent = "משחק שיטה עיוורת";
    document.body.appendChild(h1);

    const button = document.createElement("button");
    button.textContent = "הגרל מילה";
    button.onclick = () => generateRandomWord(myWords);
    document.body.appendChild(button);

    const inputContainer = document.createElement("div");

    const wordInput = document.createElement("input");
    wordInput.type = "text";
    wordInput.id = "wordInput";
    wordInput.readOnly = true;
    wordInput.style.display = "none";
    inputContainer.appendChild(wordInput);

    const label = document.createElement("label");
    label.setAttribute("for", "wordInput");
    label.id = "shownWordLabel";
    label.textContent = "המילה שהוגרלה תופיע כאן";
    inputContainer.appendChild(label);
    document.body.appendChild(inputContainer);

    const input = document.createElement("input");
    input.type = "text";
    input.id = "input";
    input.placeholder = "הקלד את המילה כאן...";
    input.oninput = updateDisplay; // עדכון תצוגה בזמן הקלדה
    document.body.appendChild(input);

    const wordDisplay = document.createElement("div");
    wordDisplay.id = "wordDisplay";
    document.body.appendChild(wordDisplay);

    const feedback = document.createElement("div");
    feedback.id = "feedback";
    document.body.appendChild(feedback);
});
