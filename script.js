// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");
const scs = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (event.key != "ArrowUp" &&
        event.key != "ArrowDown" &&
        event.key != "ArrowLeft" &&
        event.key != "ArrowRight"
    ) {
        return;
    }

    // b. update: change x and y
    if (event.key === "ArrowUp") {
        y -= 10;
    }
    if (event.key === "ArrowDown") {
        y += 10;
    }
    if (event.key === "ArrowRight") {
        x += 10;
    }
    if (event.key === "ArrowLeft") {
        x -= 10;
    }

    // c. limit: don't let them leave the desk
    if (x < 0) {
        x = 0;
    }
    if (x > 600) {
        x = 600;
    } 
    if (y < 0) {
        y = 0;
    }
    if (y > 300) {
        y = 300;
    }

    // d. move: put the glass at the new position
    glass.style.left = x -10 + "px";
    glass.style.top = y -10 + "px";

    // e. check
    stage.className = "stage";

    for (const sc of scs) {
        if (x === sc.offsetLeft && y === sc.offsetTop) {
            sc.classList.add("big");
            stage.classList.add("open-" + sc.id);
        } else {
            sc.classList.remove("big");
    }
}
};