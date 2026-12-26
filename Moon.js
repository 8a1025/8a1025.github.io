const phases = [
  { name: "New Moon",             type: "shadow", bg: "#141726", color: "#00ffb3", shadow: "inset 0 0 0 150px #141726" },
  { name: "Waxing crescent",      type: "shadow", bg: "#141726", color: "#00ffb3", shadow: "inset -56px 0 0 0 beige" },
  { name: "First quarter",        type: "half",   bg: "linear-gradient(90deg, #141726 50%, beige 50%)", color: "#00ffb3" },
  { name: "Waxing gibbous",       type: "shadow", bg: "beige",   color: "#00ffb3",    shadow: "inset 56px 0 0 0 #141726" },
  { name: "Full Moon",            type: "shadow", bg: "beige",   color: "#00ffb3",    shadow: "inset 0 0 0 0 transparent" },
  { name: "Waning gibbous",       type: "shadow", bg: "beige",   color: "#00ffb3",    shadow: "inset -56px 0 0 0 #141726" },
  { name: "Third (last) quarter", type: "half",   bg: "linear-gradient(90deg, beige 50%, #141726 50%)", color: "#00ffb3" },
  { name: "Waning crescent",      type: "shadow", bg: "#141726", color: "#00ffb3", shadow: "inset 56px 0 0 0 beige" },
  { name: "New Moon",             type: "shadow", bg: "#141726", color: "#00ffb3", shadow: "inset 0 0 0 150px #141726" }
];

const slider = document.getElementById("phases");
const moon = document.getElementById("luna-inicio");
const label = document.querySelector('label[for="phases"]');
const text = moon.querySelector("p");

function updateMoon() {
  const index = Number(slider.value) - 1;
  const phase = phases[index];

  text.textContent = phase.name;
  moon.style.color = phase.color;


  if (phase.type === "half") {
    moon.style.boxShadow = "none";
    moon.style.background = phase.bg;
  } else {
    moon.style.background = "none";
    moon.style.backgroundColor = phase.bg;
    moon.style.boxShadow = phase.shadow;
  }
}

updateMoon();
slider.addEventListener("input", updateMoon);
