const toggleButton = document.getElementById("toggleButton");
const secondToggle = document.getElementById("secondToggle")
const schedule = document.getElementById("schedule");
const countdown = document.getElementById("countdown");
const dateTime = new Date(2026, 2, 6, 0, 0, 0);
const form = document.getElementById("valentineForm");
const resultText = document.getElementById("resultText");

/* Toggle schedule visibility */
toggleButton.addEventListener("click", function () {
  gift1.hidden=!gift1.hidden;
});
secondToggle.addEventListener("click", function () {
  gift2.hidden=!gift2.hidden;
});
function updateCountdown(){
    const now = new Date();
    var difference = dateTime - now;

    if(difference<=0){
        countdown.textContent("The day is here!");
    }

    const totalSeconds= Math.floor(difference/1000);
    const days = Math.floor(totalSeconds/(24*60*60));
    const hours = Math.floor((totalSeconds% (24*60*60))/(60*60));
    const minutes = Math.floor((totalSeconds%3600)/60);
    const seconds = Math.floor((totalSeconds%60));

    countdown.textContent = `${days} days, ${hours} hours ${minutes} minutes ${seconds} seconds until I'm home`
}
updateCountdown();
const timerID = setInterval(updateCountdown,1000);
/* Handle form submission */
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const day = document.getElementById("choice").value;
  const yn = document.querySelector('input[name="ans"]:checked').value;

  resultText.textContent =
    name + " said "+yn+" to be my Valentine💖";
});
