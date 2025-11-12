const sortBtn = document.getElementById("sort-btn");
const container = document.getElementById("container");

sortBtn.addEventListener("mouseenter", function () {
  container.classList.toggle("reverse");
});

// sortBtn.addEventListener("click", function () {
//   // container.classList.toggle("reverse");
//   container.style.flexDirection = "row-reverse";
//   console.log("hi");
// });

// sortBtn.addEventListener("click", function () {
//   container.style.backgroundColor = "pink";
//   console.log("hello");
// });

// when you click the button:

// The browser detects the click.

// It tells JavaScript: “Hey, two functions are waiting for this click — run them.”

// JavaScript runs both functions — one after the other — synchronously, in the order they were added.
