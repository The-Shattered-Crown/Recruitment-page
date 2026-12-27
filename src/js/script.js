const htmlClass = document.documentElement.classList
const darkmodeButton = document.getElementById("darkmode-toggle")
const darkmode = sessionStorage.getItem("darkmodeState") === "true"

htmlClass.toggle("darkmode", darkmode)

darkmodeButton.addEventListener("click", () => {
  htmlClass.toggle("darkmode")
  sessionStorage.setItem("darkmodeState", !darkmode)
})
