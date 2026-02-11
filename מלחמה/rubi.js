
const cards = [
    { name: 'A', value: 14, img: '1.jpg' },
    { name: '2', value: 2, img: '2.jpg' },
    { name: '3', value: 3, img: '3.jpg' },
    { name: '4', value: 4, img: '4.jpg' },
    { name: '5', value: 5, img: '5.jpg' },
    { name: '6', value: 6, img: '6.jpg' },
    { name: '7', value: 7, img: '7.jpg' },
    { name: '8', value: 8, img: '8.jpg' },
    { name: '9', value: 9, img: '9.jpg' },
    { name: '10', value: 10, img: '10.jpg' },
    { name: 'J', value: 11, img: '11.jpg' },
    { name: 'Q', value: 12, img: '12.jpg' },
    { name: 'K', value: 13, img: '13.jpg' }
];

let count1 = 0; // סופר שחקן 1
let count2 = 0; // סופר שחקן 2

function drawRandomCard() {
    const randomIndex = Math.floor(Math.random() * cards.length);
    return cards[randomIndex];
}

function updateChampion() {
    let currentChampion;
    if (count1 > count2) {
        currentChampion = "אני";
    } else if (count2 > count1) {
        currentChampion = "שחקן  ";
    } else {
        currentChampion = "שוויון";
    }
   
}

document.getElementById('draw-button').addEventListener('click', function() {
    const card1 = drawRandomCard();
    const card2 = drawRandomCard();
    const resultDiv = document.getElementById('result');

    document.getElementById('player1').innerHTML = `<img src="${card1.img}" alt="קלף שלי">`;
    document.getElementById('player2').innerHTML = `<img src="${card2.img}" alt="קלף שחקן מולי">`;

    resultDiv.innerHTML = `אני שלפתי: ${card1.name} <br> השחקן מולי שלף: ${card2.name} <br>`;
    
    if (card1.value > card2.value) {
                count1++;
                resultDiv.innerHTML += "אני מנצח את הסיבוב!";
            } else if (card2.value > card1.value) {
                count2++;
                resultDiv.innerHTML += "השחקן מולי מנצח את הסיבוב!";
            } else {
                alert("😍🥳😍🥳😍🥳😍🥳יש שוויון!");
            }

    resultDiv.innerHTML += `<br> סך הכל: אני: ${count1} - השחקן מולי: ${count2}`;
    updateChampion();
});