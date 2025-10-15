let patterns = [
  "images/pattern1.png",
  "images/pattern2.png",
  "images/pattern3.png",
  "images/pattern4.png",
  "images/pattern5.png",
  "images/pattern6.png",
];

let button = document.getElementById("scatter");
let area = document.getElementById("pattern-area");

button.addEventListener("click", () => {
  area.innerHTML = "";

  for (let i = 0; i < 40; i++) {
    let img = document.createElement("img");
    img.src = patterns[i % patterns.length];
    img.classList.add("pattern");

    img.style.position = "absolute";
    img.style.width = Math.random() * 80 + 40 + "px";
    img.style.left = Math.random() * (area.clientWidth - 80) + "px";
    img.style.top = Math.random() * (area.clientHeight - 80) + "px";
    img.style.transform = `rotate(${Math.random() * 360}deg)`;
    img.style.transition = "transform 1s ease";

    img.addEventListener("mouseover", () => {
      img.style.transform = `rotate(${Math.random() * 720}deg) scale(1.2)`;
    });

    area.appendChild(img);
  }
});
