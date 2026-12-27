const htmlClass = document.documentElement.classList
const darkmodeButton = document.getElementById("darkmode-button")
const darkmode = sessionStorage.getItem("darkmodeState") === "true"

htmlClass.toggle("darkmode", darkmode)

darkmodeButton.addEventListener("click", () => {
  htmlClass.toggle("darkmode")
  sessionStorage.setItem("darkmodeState", !darkmode)
})
