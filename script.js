const toggle = document.getElementById("menu-toggle")
const menu = document.getElementById("menu")
const overlay = document.getElementById("overlay")


toggle.addEventListener("click", () => {
    menu.classList.toggle("axtive")
    overlay.classList.toggle("active")
})


overlay.addEventListener("click" , () => {
    menu.classList.remove("active")
    overlay.classList.remove("active")
})