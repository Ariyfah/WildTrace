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