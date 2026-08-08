function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    // AM or PM
    let ampm = hours >= 12 ? "PM" : "AM";

    // Convert 24-hour to 12-hour
    hours = hours % 12;
    hours = hours === 0 ? 12 : hours;

    // Add 0 before single digit
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("time").innerText =hours + ":" + minutes + ":" + seconds + " " + ampm;
    document.getElementById("date").innerText = now.toDateString();
}
updateClock();
setInterval(updateClock, 1000);