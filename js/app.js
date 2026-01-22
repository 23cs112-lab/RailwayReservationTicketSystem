function bookTrain(trainName) {
    localStorage.setItem("train", trainName);
    window.location.href = "seats.html";
}

function selectSeat(seat) {
    localStorage.setItem("seat", seat);
    window.location.href = "passenger.html";
}

function savePassenger() {
    window.location.href = "payment.html";
}

function payNow() {
    window.location.href = "confirmation.html";
}
