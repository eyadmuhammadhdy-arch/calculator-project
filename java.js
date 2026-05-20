const display = document.getElementById("display_area");
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.textContent === "C") {
            display.textContent = "";
        } else if (btn.textContent === "DEL") {
            display.textContent = display.textContent.slice(0, -1);
        } else if (btn.textContent === "=") {
            try {
                display.textContent = eval(display.textContent);
            } catch {
                display.textContent = "Error";
            }
        } else {
            display.textContent += btn.textContent;
        }
    });
});
