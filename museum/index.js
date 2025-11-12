const sortBtn = document.getElementById("sort-btn");
const container = document.getElementById("container");

sortBtn.addEventListener("mouseenter", function () {
  container.classList.toggle("reverse");
});
