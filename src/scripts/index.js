document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  header.style.visibility = "hidden";
  window.addEventListener("scroll", function () {
    let positionScroolY = this.window.scrollY;
    console.log("Position actual:", positionScroolY);
    let changeHeader = this.document.querySelector("header");
    changeHeader.style.visibility = "visible";
    if (positionScroolY < 100) {
      changeHeader.classList.remove("header--active");
      changeHeader.style.visibility='hidden';
      changeHeader.style.transition='all .5s ease-in-out'
    } else {
      changeHeader.classList.add("header--active");
    }
  });
});
