let hex = 0;
const bill = document.getElementById("bill");
const hexEl = document.getElementById("hex");

bill.addEventListener("touchstart", () => {
  hex += 1;
  hexEl.textContent = hex;
});

bill.addEventListener("mousedown", () => {
  hex += 1;
  hexEl.textContent = hex;
});
