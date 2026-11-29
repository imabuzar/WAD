function lazyLoad() {
  const images = document.querySelectorAll("img.lazy");
  const offset = 200; // 200px below bottom of viewport

  images.forEach((img) => {
    const rect = img.getBoundingClientRect();

    if (rect.top <= window.innerHeight + offset) {
      img.src = img.dataset.src;
      delete img.dataset.src;
      img.classList.remove("lazy");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  lazyLoad();
  document.addEventListener("scroll", lazyLoad);
  document.addEventListener("resize", lazyLoad);
});
