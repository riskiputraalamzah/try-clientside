const buttonInstruction = document.querySelector("button.instruction");

const boxInstruction = document.querySelector(".box-instruction");

const closeButton = document.querySelector(".box-instruction .title-box span");

[buttonInstruction, closeButton].forEach((e) => {
  e.addEventListener("click", function () {
    boxInstruction.classList.toggle("hidden");
  });
});
