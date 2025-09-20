export default function createSlider(
  imageUrls = ["/images/slide1.jpg", "/images/slide2.jpg", "/images/slide3.jpg"]
) {
  const section = document.createElement("section");
  section.className = "hero";

  section.innerHTML = `
    <div class="slider-container">
      <div class="slider">
        ${imageUrls
          .map(
            (src, i) => `
          <div class="slide ${i === 0 ? "active" : ""}">
            <img src="${src}" alt="Slide ${i + 1}">
          </div>`
          )
          .join("")}
        <button class="arrow prev" aria-label="Previous">◀</button>
        <button class="arrow next" aria-label="Next">▶</button>
        <div class="dots"></div>
      </div>
    </div>
    <a class="promo right purple" href="#">Change old book on new</a>
    <a class="promo right pink" href="#">Top 100 books 2022</a>
  `;

  const slides = Array.from(section.querySelectorAll(".slide"));
  const prevBtn = section.querySelector(".arrow.prev");
  const nextBtn = section.querySelector(".arrow.next");
  const dotsContainer = section.querySelector(".dots");
  let index = 0;
  let timer;

  // точки под слайдером
  imageUrls.forEach((_, i) => {
    const dot = document.createElement("span");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => show(i));
    dotsContainer.appendChild(dot);
  });
  const dots = Array.from(dotsContainer.children);

  function show(i) {
    slides[index].classList.remove("active");
    dots[index].classList.remove("active");
    index = (i + slides.length) % slides.length;
    slides[index].classList.add("active");
    dots[index].classList.add("active");
    restart();
  }

  function next() {
    show(index + 1);
  }
  function prev() {
    show(index - 1);
  }
  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);

  function restart() {
    clearInterval(timer);
    timer = setInterval(next, 5000);
  }
  restart();

  return section;
}
