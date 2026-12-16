const sample = document.getElementById("sample");
const textInput = document.getElementById("sample-text");
const sizeSelect = document.getElementById("type-size");

textInput.addEventListener("input", () => {
  sample.textContent = textInput.value;
});
sizeSelect.addEventListener("change", () => {
  sample.style.setProperty("--sample-size", sizeSelect.value === "auto" ? "" : sizeSelect.value);
});
document.querySelector(".controls").hidden = false;
