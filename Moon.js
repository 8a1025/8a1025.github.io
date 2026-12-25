const phases = [
  { name: "New Moon", bg: "#141726", color: "#0055ff", shadow: "inset 0 0 0 75px #141726" },
  { name: "Waxing crescent", bg: "#141726", color: "#0055ff", shadow: "inset -28px 0 0 0 beige" },
  { name: "First quarter", bg: "#141726", color: "#0055ff", shadow: "inset -75px 0 0 0 beige" },
  { name: "Waxing gibbous", bg: "beige", color: "#0055ff", shadow: "inset 28px 0 0 0 #141726" },
  { name: "Full Moon", bg: "beige", color: "#0055ff", shadow: "inset 0 0 0 0 transparent" },
  { name: "Waning gibbous", bg: "beige", color: "#0055ff", shadow: "inset -28px 0 0 0 #141726" },
  { name: "Third (last) quarter", bg: "#141726", color: "#0055ff", shadow: "inset 75px 0 0 0 beige" },
  { name: "Waning crescent", bg: "#141726", color: "#0055ff", shadow: "inset 28px 0 0 0 beige" }
];

const slider = document.getElementById("phases");
const moon = document.getElementById("luna-inicio");
const label = document.querySelector('label[for="phases"]');
const text = moon.querySelector("p");

function updateMoon() {
  const index = Number(slider.value) - 1; // 1..8 -> 0..7
  const phase = phases[index];

  text.textContent = phase.name;
  moon.style.backgroundColor = phase.bg;
  moon.style.color = phase.color;
  moon.style.boxShadow = phase.shadow;
}

updateMoon();
slider.addEventListener("input", updateMoon);