const burger = document.querySelector(".burger")
const nav = document.querySelector("header nav")
const burgerIcon = burger.querySelector("i")

function closeMenu() {
  nav.classList.remove("active")
  burgerIcon.classList.remove("fa-xmark")
  burgerIcon.classList.add("fa-bars")
}

burger.addEventListener("click", () => {
  if (nav.classList.contains("active")) {
    closeMenu()
  } else {
    nav.classList.add("active")
    burgerIcon.classList.remove("fa-bars")
    burgerIcon.classList.add("fa-xmark")
  }
})

nav.querySelectorAll("li, button").forEach((item) => {
  item.addEventListener("click", () => {
    closeMenu()
  })
})

document.addEventListener("click", (e) => {
  if (!nav.contains(e.target) && !burger.contains(e.target)) {
    closeMenu()
  }
})