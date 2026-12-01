// Browser-only simulation of the lighting responses.
// This is not a speech recognition implementation.

const colors = {
    red: "#e56868",
    blue: "#568cef",
    green: "#6cdb9b",
    off: "#252b33"
};

const buttons = document.querySelectorAll("[data-light]");
const status = document.getElementById("demo-status");

function setLight(command) {
    const color = colors[command];
    const isOff = command === "off";

    document.getElementById("glow-start").setAttribute("stop-color", color);
    document.getElementById("glow-start").setAttribute("stop-opacity", isOff ? "0" : ".65");
    document.getElementById("glow-end").setAttribute("stop-color", color);
    document.getElementById("light-bulb").setAttribute("fill", color);
    document.getElementById("light-beam").setAttribute("fill", color);
    document.getElementById("light-beam").setAttribute("opacity", isOff ? "0" : ".08");
    document.getElementById("lit-object").setAttribute("fill", color);

    buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.light === command));
    });

    status.textContent = isOff
        ? "Command: Light disabled"
        : `Command: Set light color to ${command}`;
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        setLight(button.dataset.light);
    });
});
