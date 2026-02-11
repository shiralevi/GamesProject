
    let questions = [
        {
            question: "מהי הבירה של ישראל?",
            answers: ["תל אביב", "ירושלים", "חיפה", "נתניה"],
            correct: 1
        },
        {
            question: "מהו צבע השמיים ביום בהיר?",
            answers: ["ירוק", "כחול", "אדום", "שחור"],
            correct: 1
        },
        {
            question: "מי היה אבא של יהושוע בן נון?",
            answers: ["כלב", "יהודה", "נון", "משה"],
            correct: 2
        },
        {
            question: "מה הצבע של השמש",
            answers: ["ירוק", "צהוב", "אדום", "כתום"],
            correct: 1
        },
        {
            question: "מה אוכלים בפסח?",
            answers: ["מצה", "עגבניה", "לחם", "חמץ"],
            correct: 3
        },
        {
            question: "כמה ימים יש בשבוע?",
            answers: ["6", "7", "8", "5"],
            correct: 1
        }

    ];

    let currentQuestion = 0;
    let score = 0;

    function loadQuestion() {
        const questionDiv = document.getElementById('question');
        const answersDiv = document.getElementById('answers');
        answersDiv.innerHTML = ""; // ניקוי תשובות קודמות

        questionDiv.innerHTML = questions[currentQuestion].question;

        questions[currentQuestion].answers.forEach((answer, index) => {
            const answerDiv = document.createElement('div');
            answerDiv.innerHTML = answer;
            answerDiv.className = 'answer-card';
            answerDiv.onclick = () => checkAnswer(index);
            answersDiv.appendChild(answerDiv);
        });
    }

    function checkAnswer(selected) {
        const answersDiv = document.getElementById('answers');
        
        if (selected === questions[currentQuestion].correct) {
            score++;
            answersDiv.children[selected].classList.add('correct');
        } else {
            answersDiv.children[selected].classList.add('incorrect');
            answersDiv.children[questions[currentQuestion].correct].classList.add('correct'); // להראות תשובה נכונה
        }

        document.getElementById('score').innerText = score;
        currentQuestion++;

        if (currentQuestion < questions.length) {
            setTimeout(loadQuestion, 2000);
        } else {
            setTimeout(() => alert(`סיימת את המשחק! ניקוד סופי: ${score}`), 2000);
        }
    }
    function gameOver() {
        const restart = confirm(`סיימת את המשחק! ניקוד סופי: ${score}. האם תרצה להתחיל שוב?`);
        if (restart) {
            currentQuestion = 0;
            score = 0;
            document.getElementById('score').innerText = score;
            loadQuestion();
        }
    }
    
    // Update setTimeout in checkAnswer function
    if (currentQuestion < questions.length) {
        setTimeout(loadQuestion, 1500);
    } else {
        setTimeout(gameOver, 1500); 
    }
    
    loadQuestion();


