
// Dark mode
const toggle = document.getElementById("darkToggle");
toggle.onclick = () => {
  document.body.classList.toggle("dark");
};

// Rotating menu
const items = ["Momo", "Burger", "Pizza", "Chowmein"];
let i = 0;
setInterval(() => {
  document.getElementById("rotatingMenu").innerText = items[i];
  i = (i + 1) % items.length;
}, 2000);
