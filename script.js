let darkMode = false;

function toggleImage() {
  const img = document.getElementById("scorpionImage");
  const body = document.body;
  const label = document.getElementById("toggleLabel");

  darkMode = !darkMode;

  // Переключение изображения
  img.src = darkMode ? "scorpion.jpg" : "scorpionInvert.jpg";

  // Переключение фона
  body.style.backgroundColor = darkMode ? "white" : "black";

  // Переключение цвета label
  label.style.backgroundColor = darkMode ? "black" : "white";
  label.style.borderColor = darkMode ? "white" : "black";
}

function toggleImage2() {
  const body = document.body;
  const label = document.getElementById("toggleLabe2");

  darkMode = !darkMode;

  // Переключение фона
  body.style.backgroundColor = darkMode ? "white" : "black";

  // Переключение цвета label
  label.style.backgroundColor = darkMode ? "black" : "white";
  label.style.borderColor = darkMode ? "white" : "black";
}

function toggleImage3() {
  const body = document.body;
  const label = document.getElementById("toggleLabel");

  darkMode = !darkMode;


  // Переключение фона
  body.style.backgroundColor = darkMode ? "black" : "white";

  // Переключение цвета label
  label.style.backgroundColor = darkMode ? "white" : "black";
  label.style.borderColor = darkMode ? "black" : "white";
}



//666
const dateElement = document.getElementById("glitch");
  if (dateElement) {
    const h1 = dateElement.querySelector("h1");

    dateElement.addEventListener("mouseenter", () => {
      h1.textContent = "6 6 6";
      h1.style.fontWeight = "900";
    });

    dateElement.addEventListener("mouseleave", () => {
      h1.textContent = "2025";
      h1.style.fontWeight = "bold";
    });
  }




//shop

const mainImage = document.getElementById("mainImage");
const defaultImage = "iphone1.png";

function changeImage(zone) {
  mainImage.src = `iphone${zone}.png`;
}

document.querySelector('.shop1').addEventListener('mouseleave', () => {
  mainImage.src = defaultImage;
});

