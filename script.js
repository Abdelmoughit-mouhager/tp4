const zone1 = document.getElementById("id1");
let time =10*60;
setInterval(() => {
    time = time - 1;
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
  if (seconds < 10) {
    seconds = "0" + seconds;
  }
  zone1.textContent = minutes + ":" + seconds;
}, 1000);
if (time <= 0) {
    clearInterval(time);
    
}