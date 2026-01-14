const messages = [
    "yakin nihh?",
    "beneran yakin banget?",
    "serius ndamawu?",
    "ayolahh sayangg",
    "coba difikirin lagi:(",
    "kalo kamu pilih nda skunyah sedi lohh",
    "aku beneran sedih:((",
    "sedii buangedh..buangedh..buangedhh☹☹",
    "yasuda dechh akunyah berenti nanya",
    "eheheh besyandaa pilih IYA yahh sayanggg💕"

];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}