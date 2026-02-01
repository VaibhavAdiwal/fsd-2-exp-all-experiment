const svg = document.getElementById("canvas");
const undoBtn = document.getElementById("undo");
const count = document.getElementById("count");

let circles = [];

svg.addEventListener("click", e => {
  const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  c.setAttribute("cx", e.offsetX);
  c.setAttribute("cy", e.offsetY);
  c.setAttribute("r", 8);
  c.setAttribute("fill", "dodgerblue");
  svg.appendChild(c);
  circles.push(c);
  count.textContent = circles.length;
});

undoBtn.addEventListener("click", () => {
  const last = circles.pop();
  if (last) {
    svg.removeChild(last);
    count.textContent = circles.length;
  }
});