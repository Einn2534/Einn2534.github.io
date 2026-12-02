const movie = document.getElementById("movie");
const video = movie.querySelector("video");
const closeButton = movie.querySelector(".close");
let opener;

if (typeof movie.showModal === "function") {
  document.querySelectorAll("[data-movie]").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      opener = link;
      movie.showModal();
      video.currentTime = 0;
      video.play().catch(() => {});
    });
  });

  closeButton.addEventListener("click", () => movie.close());
  closeButton.addEventListener("keydown", event => {
    if (event.key === "Tab" && event.shiftKey) {
      event.preventDefault();
      video.focus();
    }
  });
  movie.querySelector("#movie-focus-end").addEventListener("focus", () => closeButton.focus());
  movie.addEventListener("click", event => {
    const bounds = movie.getBoundingClientRect();
    if (event.target === movie && (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom)) movie.close();
  });
  movie.addEventListener("close", () => {
    video.pause();
    if (opener) opener.focus({ preventScroll: true });
  });
}
