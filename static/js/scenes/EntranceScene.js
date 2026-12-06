class EntranceScene extends Phaser.Scene {
    constructor() {
        super("EntranceScene");
    }

    create(data = {}) {
        sessionStorage.setItem("currentScene", "EntranceScene");
        document.getElementById("location-name").textContent = "Entrance Plaza";

        // Grass
        this.cameras.main.setBackgroundColor("#a6cb8b");

        // Walking path
        this.add.rectangle(450, 300, 120, 600, 0xe9d7b3);
        this.add.rectangle(450, 300, 900, 110, 0xe9d7b3);

        // Trees
        this.createTree(50, 70);
        this.createTree(50, 200);
        this.createTree(300, 70);

        this.createTree(850, 70);
        this.createTree(850, 200);
        this.createTree(600, 70);

        this.createTree(50, 430);
        this.createTree(50, 550);
        this.createTree(300, 550);

        this.createTree(850, 430);
        this.createTree(850, 550);
        this.createTree(600, 550);

        this.interactables = [];
        this.obstacles = [];

        // Park Guide
        this.createGuide(570, 400);

        // Wordle stall
        this.createStall(180, 150, "WORDLE", 0xe8aa68);

        // RiverEscape stall
        this.add.ellipse(700, 150, 240, 190, 0x65c3db);
        this.add.rectangle(700, 220, 50, 70, 0xb99b73);

        for (let y = 190; y < 255; y += 10) {
            this.add.rectangle(700, y, 50, 2, 0x916746);
        }

        this.createStall(700, 150, "RIVER ESCAPE", 0x916746);

        // Wildlife Park entrance
        this.add.rectangle(450, 25, 160, 40, 0x416b49);

        this.add.text(450, 25, "WILDLIFE PARK ↑", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        // Greenhouse entrance
        this.add.rectangle(810, 300, 170, 40, 0x416b49);

        this.add.text(810, 300, "GREENHOUSE →", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        // To Food Gallery
        this.add.rectangle(110, 300, 190, 40, 0x416b49);

        this.add.text(110, 300, "← FOOD GALLERY", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        // Player spawn position
        let spawnX = 450;
        let spawnY = 350;

        if (data.from === "WildlifeScene") {
            spawnX = 450;
            spawnY = 100;
        } else if (data.from === "GreenhouseScene") {
            spawnX = 850;
            spawnY = 300;
        } else if (data.from === "FoodScene") {
            spawnX = 50;
            spawnY = 300;
        }

        // Human visitor
        this.player = this.add.container(spawnX, spawnY);

        const body = this.add.rectangle(0, 0, 26, 36, 0x3273c8);
        const head = this.add.circle(0, -27, 13, 0xf2c49b);
        const legs = this.add.rectangle(0, 25, 20, 18, 0x30394a);

        this.player.add([legs, body, head]);

        // Keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = this.input.keyboard.addKeys("W,A,S,D,E");

        // Interaction hint
        this.interactHint = this.add.text(450, 570, "Press E to interact", {
            fontSize: "16px",
            color: "#ffffff",
            backgroundColor: "#244b35",
            padding: { x: 12, y: 6 }
        }).setOrigin(0.5)
        .setDepth(100)
        .setVisible(false)
        .setInteractive({ useHandCursor: true });

        // Click the interaction hint
        this.interactHint.on("pointerdown", () => {
            if (this.interactHint.visible) {
                this.interactWithNearest();
            }
        });
    }

// ===================================================================
// TREE DESIGN
// ==================================================================

    createTree(x, y) {
        // Shadow
        this.add.ellipse(x + 5, y + 15, 50, 30, 0x749d61);

        // Tree trunk
        this.add.rectangle(x, y + 10, 12, 30, 0x916746);

        // Leaves
        this.add.circle(x, y - 8, 28, 0x508b53);
        this.add.circle(x - 10, y - 18, 18, 0x69a465);
    }

// ===================================================================
// PARK GUIDE
// ==================================================================

    createGuide(x, y) {
        const guide = this.add.container(x, y);

        const legs = this.add.rectangle(0, 25, 20, 18, 0x30394a);
        const body = this.add.rectangle(0, 0, 26, 36, 0x416b49);
        const head = this.add.circle(0, -27, 13, 0xf2c49b);
        const hat = this.add.rectangle(0, -37, 28, 9, 0x244b35);

        const label = this.add.text(0, -60, "GUIDE", {
            fontSize: "14px",
            color: "#ffffff",
            backgroundColor: "#244b35",
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5);

        guide.add([legs, body, head, hat, label]);

        // Guide collision boundary
        this.obstacles.push(
            new Phaser.Geom.Rectangle(
                x - 18,
                y - 42,
                36,
                76
            )
        );

        // Guide interaction
        this.interactables.push({
            x: x,
            y: y,
            name: "Park Guide",
            action: () => {
                document.getElementById("guide-popup").showModal();
            }
        });
    }

// ===================================================================
// MINI-GAME STALLS
// ==================================================================

    createStall(x, y, name, color) {
        // Stall shadow
        this.add.rectangle(x + 5, y + 8, 150, 110, 0x749d61);

        // Stall body
        this.add.rectangle(x, y, 150, 110, 0xfff1d8);

        // Roof
        this.add.rectangle(x, y - 55, 170, 35, color);

        // Counter
        this.add.rectangle(x, y + 35, 150, 20, 0xb99b73);

        // Stall name
        this.add.text(x, y - 10, name, {
            fontSize: "20px",
            fontFamily: "Arial",
            fontStyle: "bold",
            color: "#244b35"
        }).setOrigin(0.5);

        // Stall collision boundary
        this.obstacles.push(
            new Phaser.Geom.Rectangle(
                x - 85,
                y - 73,
                170,
                128
            )
        );

        // Stall interaction
        this.interactables.push({
            x: x,
            y: y,
            name: name,
            action: () => {
                if (name === "WORDLE") {
                    openMiniGame("/wordle");
                } else if (name === "RIVER ESCAPE") {
                    openMiniGame("/riverEscape");
                }
            }
        });
    }

// ===================================================================
// PLAYER COLLISION
// ==================================================================

    // Check player collision
    checkCollision(x, y) {
        const playerBounds = new Phaser.Geom.Rectangle(
            x - 13,
            y - 40,
            26,
            74
        );

        return this.obstacles.some(obstacle =>
            Phaser.Geom.Intersects.RectangleToRectangle(
                playerBounds,
                obstacle
            )
        );
    }

// ===================================================================
// INTERACTION SYSTEM
// ==================================================================

    // Find the nearest interactive object
    getNearestInteractable() {
        let nearest = null;
        let nearestDistance = 150;

        for (const object of this.interactables) {
            const distance = Phaser.Math.Distance.Between(
                this.player.x,
                this.player.y,
                object.x,
                object.y
            );

            if (distance <= nearestDistance) {
                nearest = object;
                nearestDistance = distance;
            }
        }

        return nearest;
    }

    // Interact with the nearest object
    interactWithNearest() {
        if (document.querySelector("dialog[open]")) {
            return;
        }

        const nearest = this.getNearestInteractable();

        if (nearest) {
            nearest.action();
        }
    }

// ===================================================================
// PLAYER MOVEMENT
// ==================================================================

    update(time, delta) {
        if (document.querySelector("dialog[open]")) {
            return;
        }

        const speed = 200;
        const distance = speed * (Math.min(delta, 50) / 1000);

        let nextX = this.player.x;
        let nextY = this.player.y;

        if (this.cursors.left.isDown || this.keys.A.isDown || touchInput.left) {
            nextX -= distance;
        }

        if (this.cursors.right.isDown || this.keys.D.isDown || touchInput.right) {
            nextX += distance;
        }

        if (this.cursors.up.isDown || this.keys.W.isDown || touchInput.up) {
            nextY -= distance;
        }

        if (this.cursors.down.isDown || this.keys.S.isDown || touchInput.down) {
            nextY += distance;
        }

        // Check horizontal collision
        if (!this.checkCollision(nextX, this.player.y)) {
            this.player.x = nextX;
        }

        // Check vertical collision
        if (!this.checkCollision(this.player.x, nextY)) {
            this.player.y = nextY;
        }

        // Keep the player inside the game screen
        this.player.x = Phaser.Math.Clamp(this.player.x, 20, 880);
        this.player.y = Phaser.Math.Clamp(this.player.y, 50, 560);

        // Interaction hint
        const nearest = this.getNearestInteractable();

        if (nearest) {
            this.interactHint
                .setPosition(
                    Phaser.Math.Clamp(this.player.x, 110, 790),
                    Math.max(20, this.player.y - 65)
                )
                .setVisible(true);
        } else {
            this.interactHint.setVisible(false);
        }

        // Press E to interact
        if (Phaser.Input.Keyboard.JustDown(this.keys.E) && nearest) {
            this.interactWithNearest();
            return;
        }

        // Enter Wildlife Park
        if (this.player.y <= 55 &&
            this.player.x >= 390 &&
            this.player.x <= 510) {

            this.scene.start("WildlifeScene", {
                from: "EntranceScene"
            });
        }

        // Enter Greenhouse
        if (this.player.x >= 875 &&
            this.player.y >= 245 &&
            this.player.y <= 355) {

            this.scene.start("GreenhouseScene", {
                from: "EntranceScene"
            });
        }

        // Enter Food Gallery
        if (this.player.x <= 25 &&
            this.player.y >= 245 &&
            this.player.y <= 355) {

            this.scene.start("FoodScene", {
                from: "EntranceScene"
            });
        }
    }
}