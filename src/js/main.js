const form = document.forms[0]
const submitButton = form.querySelector("button")
const textFields = Array.from(form.querySelectorAll("input, textarea"))
const checkbox = document.getElementById("checkbox")

form.addEventListener("input", () => {
  if (form.checkValidity()) {
    submitButton.disabled = false
    submitButton.removeAttribute("title")
  } else {
    submitButton.title = "Please fill all fields and accept the terms to submit"
    submitButton.disabled = true
  }
})
// Both these event listeners handle keyboard navigation
form.addEventListener("keydown", (clicked) => {
  const key = clicked.key
  const activeElement = document.activeElement
  const index = textFields.indexOf(activeElement)
  const ForwardIndex = textFields[index + 1]
  const BackwardIndex = textFields[index - 1]

  if (key === "Enter" && index <= 2) {
    clicked.preventDefault()
    ForwardIndex?.focus()
  }
  // !activeElememt.value makes sure its empty
  else if (key === "Backspace" && !activeElement.value) {
    clicked.preventDefault()
    BackwardIndex?.focus()
  } else if (!clicked.altKey) {
    return
  }
  // Only runs when altKey is clicked
  //Switches input fields after checking if they exist
  if (key === "ArrowDown") {
    ForwardIndex?.focus()
  } else if (key === "ArrowUp") {
    BackwardIndex?.focus()
  } else {
    textFields[Number(key)]?.focus()
  }
})

document.addEventListener("keydown", (clicked) => {
  const key = clicked.key

  if (key === "4") {
    checkbox.checked = !checkbox.checked
    form.dispatchEvent(new Event("input"))
  } else if (key === "5") {
    submitButton.click()
  }
})
