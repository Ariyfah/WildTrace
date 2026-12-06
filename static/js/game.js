const touchInput = {
    up: false,
    down: false,
    left: false,
    right: false
};

document.querySelectorAll(".dpad button").forEach(button => {
    const direction = button.dataset.direction;

    button.addEventListener("pointerdown", event => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        touchInput[direction] = true;
    });

    function stopMovement() {
        touchInput[direction] = false;
    }

    button.addEventListener("pointerup", stopMovement);
    button.addEventListener("pointercancel", stopMovement);
    button.addEventListener("lostpointercapture", stopMovement);
});

window.addEventListener("blur", () => {
    Object.keys(touchInput).forEach(direction => {
        touchInput[direction] = false;
    });
});

const controls = document.getElementById("touch-controls");

document.getElementById("controls-btn").onclick = () => {
    controls.hidden = !controls.hidden;

    Object.keys(touchInput).forEach(direction => {
        touchInput[direction] = false;
    });
};

const scenes = {
    EntranceScene,
    WildlifeScene,
    GreenhouseScene,
    BirdScene,
    ReptileScene,
    MarineScene,
    FoodScene
};

const savedScene = sessionStorage.getItem("currentScene");

const startScene = Object.hasOwn(scenes, savedScene)
    ? savedScene
    : "EntranceScene";

const config = {
    type: Phaser.AUTO,

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.NO_CENTER,
        width: 900,
        height: 600
    },

    parent: "game-container",

    backgroundColor: "#8bcf91",

    scene: [
        scenes[startScene],
        ...Object.values(scenes).filter(
            scene => scene !== scenes[startScene]
        )
    ]
};

const game = new Phaser.Game(config);

// Disable game input while a popup is open
const popupObserver = new MutationObserver(() => {
    game.input.enabled = !document.querySelector("dialog[open]");
});

popupObserver.observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ["open"]
});