
const config = {
    type: Phaser.AUTO,

    width: 900,
    height: 600,

    parent: "game-container",

    backgroundColor: "#8bcf91",

    scene: [EntranceScene, WildlifeScene,GreenhouseScene]
};

const game = new Phaser.Game(config);
