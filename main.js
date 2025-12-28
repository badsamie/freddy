let cam = 1;
const camBtn = document.getElementById("camBtn");
const powerBtn = document.getElementById("powerBtn");
const label = document.querySelector(".camera-label");

camBtn.onclick = () => {
  cam++;
  if (cam > 4) cam = 1;
  label.textContent = "CAM 0" + cam;
};

powerBtn.onclick = () => {
  document.body.style.filter = "brightness(0.3)";
  alert("Питание на исходе!");
};
let power = 100;
const powerText = document.getElementById("powerValue");


setInterval(() => {
  power--;

  if (power < 0) power = 0;
  powerText.textContent = power + "%";

  
  if (power <= 20) {
    powerText.parentElement.classList.add("low");
  }


  if (power === 0) {
    document.body.style.filter = "brightness(0.2)";
    alert("Энергия закончилась!");
  }
}, 1000);
