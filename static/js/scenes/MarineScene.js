class MarineScene extends Phaser.Scene{
    constructor(){
        super("MarineScene");
    }



    create(data = {}) {
        sessionStorage.setItem("currentScene", "MarineScene");
        document.getElementById("location-name").textContent = "Wildlife Park - Marine";

        //Grass background
        this.cameras.main.setBackgroundColor("#a6cb8b");

        //Walking path
        this.add.rectangle(450,300,120,600,0xe9d7b3);
        this.add.rectangle(450,300,900,110,0xe9d7b3);

        // Return to Forest Zone
        this.add.rectangle(810, 300, 170, 40, 0x416b49);

        this.add.text(810, 300, "FOREST ZONE →", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        // To Food Gallery
        this.add.rectangle(450, 575, 190, 40, 0x416b49);

        this.add.text(450, 575, "FOOD GALLERY ↓", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        this.enclosureBounds = [];
        this.interactables = [];
        this.interactionPending = false;

        //Animal enclosure
        this.createEnclosure(180, 140, "Hawksbill Sea Turtle");
        this.createTurtleHabitat(180,140);

        this.createEnclosure(720, 140, "Dugong");
        this.createDugongHabitat(720,140);

        //Hawksbill Sea Turtle
        this.turtle = this.createSeaTurtle(180,140);
        this.turtle.setScale(0.55);
        this.moveTurtle();

        //Dugong
        this.dugong = this.createDugong(720,140);
        this.dugong.setScale(0.65);
        this.moveDugong();

        // Player spawn position
        let spawnX = 850;
        let spawnY = 300;

        if (data.from === "FoodScene") {
            spawnX = 450;
            spawnY = 500;
        }

        this.player = this.add.container(spawnX, spawnY);

        const body = this.add.rectangle(0, 0, 26, 36, 0x3273c8);
        const head = this.add.circle(0, -27, 13, 0xf2c49b);
        const legs = this.add.rectangle(0, 25, 20, 18, 0x30394a);

        this.player.add([legs, body, head]);

        // Keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = this.input.keyboard.addKeys("W,A,S,D,E");

        this.interactHint = this.add.text(450, 570, "Press E to interact", {
            fontSize: "16px",
            color: "#ffffff",
            backgroundColor: "#244b35",
            padding: { x: 12, y: 6 }
        }).setOrigin(0.5)
        .setDepth(100)
        .setVisible(false)
        .setInteractive({ useHandCursor: true });

        this.interactHint.on("pointerdown", () => {
            this.interactWithNearest();
        });

    }

    createEnclosure(x, y, name) {

        this.enclosureBounds.push(
            new Phaser.Geom.Rectangle(
                x - 105,
                y - 85,
                210,
                170
            )
        );

        // Ground
        this.add.rectangle(x, y, 210, 170, 0xc5dca4);

        // Fence
        this.add.rectangle(x, y, 210, 170)
            .setStrokeStyle(5, 0x47798c);

        // Animal name board
        this.add.rectangle(x, y + 70, 180, 28, 0x416b49);

        this.add.text(x, y + 70, name, {
            fontSize: "14px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        const target = {
            x: x,
            y: y,
            name: name,
            action: () => this.showAnimalInfo(name)
        };

        this.interactables.push(target);
    }

//--------------------------------------------------------------------------
//     ANIMAL    HABITATS    DESIGNS
//--------------------------------------------------------------------------
    createTurtleHabitat(x, y) {
        // Aquarium water
        this.add.rectangle(x, y - 15, 200, 130, 0x75b6ca);

        // Sandy seabed
        this.add.ellipse(x, y + 35, 185, 25, 0xcfc19e);

        // Water reflections
        for (let i = 0; i < 4; i++) {
            this.add.ellipse(
                x - 65 + i * 40,
                y - 55,
                30, 4,
                0xffffff, 0.25
            );
        }

        // Seaweed
        for (let i = 0; i < 5; i++) {
            this.add.ellipse(
                x - 70 + i * 6,
                y + 15,
                7, 40,
                0x468c75
            ).setAngle(-20 + i * 10);
        }

        // Coral
        const coral = this.add.graphics();
        coral.lineStyle(5, 0xd98c83);

        coral.lineBetween(x + 65, y + 35, x + 65, y - 5);
        coral.lineBetween(x + 65, y + 20, x + 48, y + 5);
        coral.lineBetween(x + 65, y + 10, x + 80, y - 5);
        coral.lineBetween(x + 48, y + 5, x + 48, y - 10);
        coral.lineBetween(x + 80, y - 5, x + 85, y - 15);

        // Small rocks
        this.add.ellipse(x + 35, y + 35, 25, 12, 0x879b9c);
        this.add.ellipse(x + 20, y + 38, 18, 10, 0xa5b5b3);

        // Bubbles
        this.add.circle(x - 40, y - 25, 4, 0xffffff, 0.4);
        this.add.circle(x - 35, y - 40, 3, 0xffffff, 0.4);
    }

    createDugongHabitat(x, y) {
        // Seawater
        this.add.rectangle(x, y - 15, 200, 130, 0x75b6ca);

        // Sandy seabed
        this.add.ellipse(x, y + 35, 185, 25, 0xcfc19e);

        // Water reflections
        for (let i = 0; i < 4; i++) {
            this.add.ellipse(
                x - 65 + i * 40, y - 55,
                30, 4, 0xffffff, 0.25
            );
        }

        // Seagrass patches
        for (let j = 0; j < 3; j++) {
            for (let i = 0; i < 5; i++) {
                this.add.ellipse(
                    x - 75 + j * 65 + i * 6,
                    y + 18,
                    7, 35,
                    0x468c75
                ).setAngle(-25 + i * 12);
            }
        }

        // Small rocks
        this.add.ellipse(x + 25, y + 38, 22, 10, 0x879b9c);
        this.add.ellipse(x - 30, y + 35, 18, 8, 0xa5b5b3);

        // Bubbles
        this.add.circle(x - 55, y - 25, 4, 0xffffff, 0.4);
        this.add.circle(x - 50, y - 40, 3, 0xffffff, 0.4);
    }
//------------------------------------------------------------------------------
//            ANIMALS'     MOVEMENT
//------------------------------------------------------------------------------
    moveTurtle() {
        const targetX = Phaser.Math.Between(120, 240);
        const targetY = Phaser.Math.Between(100, 165);

        // Change swimming direction
        this.turtle.setScale(
            targetX > this.turtle.x ? -0.55 : 0.55,
            0.55
        );

        // Swimming movement
        this.tweens.add({
            targets: this.turtle,
            x: targetX,
            y: targetY,
            duration: 3000,
            ease: "Sine.easeInOut",
            onComplete: () => {
                this.moveTurtle();
            }
        });
    }

    moveDugong() {
        const targetX = Phaser.Math.Between(680, 760);
        const targetY = Phaser.Math.Between(105, 160);

        this.dugong.setScale(
            targetX > this.dugong.x ? -0.65 : 0.65,
            0.65
        );

        this.tweens.add({
            targets: this.dugong,
            x: targetX,
            y: targetY,
            duration: 4000,
            ease: "Sine.easeInOut",
            onComplete: () => this.moveDugong()
        });
    }



    isBlocked(x, y) {
        const playerBounds = new Phaser.Geom.Rectangle(
            x - 13,
            y - 40,
            26,
            74
        );

        return this.enclosureBounds.some(enclosure =>
            Phaser.Geom.Intersects.RectangleToRectangle(
                playerBounds,
                enclosure
            )
        );
    }


//-------------------------------------------------------------------------------------------------
//                   ANIMAL        DESIGNS
//-------------------------------------------------------------------------------------------------
    createSeaTurtle(x, y) {
        const turtle = this.add.container(x, y);
        const g = this.add.graphics();

        // Tail
        g.fillStyle(0x77865b);
        g.fillTriangle(35, -5, 48, 0, 35, 5);

        // Front flippers
        g.fillStyle(0x84966a);
        g.fillEllipse(-20, -26, 22, 45);
        g.fillEllipse(-20, 26, 22, 45);

        // Back flippers
        g.fillEllipse(25, -23, 20, 30);
        g.fillEllipse(25, 23, 20, 30);

        // Head
        g.fillStyle(0x84966a);
        g.fillEllipse(-43, 0, 30, 23);

        // Pointed beak
        g.fillStyle(0xb2aa78);
        g.fillTriangle(-50, -7, -65, 0, -50, 7);

        // Shell outline
        g.fillStyle(0x59452e);
        g.fillEllipse(0, 0, 85, 65);

        // Shell
        g.fillStyle(0x967044);
        g.fillEllipse(0, 0, 75, 55);

        // Shell patterns
        g.fillStyle(0xb58b50);
        g.fillEllipse(-20, 0, 23, 25);
        g.fillEllipse(5, 0, 23, 25);
        g.fillEllipse(26, 0, 15, 23);
        g.fillEllipse(-8, -19, 25, 12);
        g.fillEllipse(-8, 19, 25, 12);
        g.fillEllipse(17, -17, 20, 12);
        g.fillEllipse(17, 17, 20, 12);

        // Eyes
        g.fillStyle(0x222222);
        g.fillCircle(-47, -7, 2.5);
        g.fillCircle(-47, 7, 2.5);

        turtle.add(g);

        return turtle;
    }

    createDugong(x, y) {
        const dugong = this.add.container(x, y);
        const g = this.add.graphics();

        const bodyColor = 0x9da6a3;
        const darkColor = 0x85918e;

        // Tapered tail
        g.fillStyle(bodyColor);
        g.fillTriangle(15, -23, 75, 0, 15, 23);
        g.fillEllipse(55, 0, 45, 16);

        // Whale-like tail flukes
        g.fillStyle(darkColor);
        g.fillEllipse(78, -12, 15, 32);
        g.fillEllipse(78, 12, 15, 32);

        // Large rounded body
        g.fillStyle(bodyColor);
        g.fillEllipse(-5, 0, 125, 57);

        // Lighter belly
        g.fillStyle(0xb5bdb7);
        g.fillEllipse(-10, 14, 90, 26);

        // Rounded head
        g.fillStyle(bodyColor);
        g.fillEllipse(-51, 0, 48, 45);

        // Large downward-facing snout
        g.fillStyle(darkColor);
        g.fillEllipse(-68, 14, 35, 34);
        g.fillEllipse(-74, 22, 27, 19);

        // Front flipper
        g.fillStyle(darkColor);
        g.fillEllipse(-25, 26, 19, 35);

        // Small eye
        g.fillStyle(0x303638);
        g.fillCircle(-57, -7, 2.5);

        // Nostrils
        g.fillCircle(-76, 5, 1.8);
        g.fillCircle(-71, 4, 1.8);

        // Mouth
        g.lineStyle(1.5, 0x626e69);
        g.lineBetween(-84, 23, -68, 26);

        dugong.add(g);

        return dugong;
    }

   async showAnimalInfo(name) {
        try {
            const response = await fetch("/api/animals");
            const animals = await response.json();

            const animal = animals.find(a => a.name === name);

            if (!animal) {
                alert("Animal information not found.");
                return;
            }

            document.getElementById("animal-name").textContent = animal.name;
            document.getElementById("animal-scientific").textContent = animal.scientific_name;
            document.getElementById("animal-status").textContent = animal.status;
            document.getElementById("animal-location").textContent = animal.state;
            document.getElementById("animal-habitat").textContent = animal.habitat;
            document.getElementById("animal-population").textContent = animal.population;
            document.getElementById("animal-facts").textContent = animal.facts;
            document.getElementById("animal-image").src = animal.image;

            document.getElementById("animal-popup").showModal();

        } catch (error) {
            console.error("Error loading animal information:", error);
        }
    }

    // Find the nearest interactive object
    getNearestInteractable() {
        let nearest = null;
        let nearestDistance = 65;

        for (const object of this.interactables) {
            const dx = Math.max(
                0, Math.abs(this.player.x - object.x) - 105
            );

            const dy = Math.max(
                0, Math.abs(this.player.y - object.y) - 85
            );

            const distance = Math.hypot(dx, dy);

            if (distance < nearestDistance) {
                nearest = object;
                nearestDistance = distance;
            }
        }

        return nearest;
    }

    // Interact with the selected object
    async interactWith(object) {
        if (!object ||
            this.interactionPending ||
            document.querySelector("dialog[open]")) {
            return;
        }

        this.interactionPending = true;

        try {
            await object.action();
        } finally {
            this.interactionPending = false;
        }
    }

    // Interact with the nearest object
    interactWithNearest() {
        return this.interactWith(this.getNearestInteractable());
    }

    update(time, delta) {
        if (this.interactionPending || document.querySelector("dialog[open]")) return;

        if (document.getElementById("animal-popup").open) {
            return;
        }

        const speed = 200;
        const distance = speed * (delta / 1000);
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

        // Check enclosure collision
        if (!this.isBlocked(nextX, this.player.y)) {
            this.player.x = nextX;
        }

        if (!this.isBlocked(this.player.x, nextY)) {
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

        // Return to Wildlife - Forest Scene
        if (this.player.x >= 875 && this.player.y >= 245 && this.player.y <= 355) {
            this.scene.start("WildlifeScene", {from: "MarineScene"});
        }

        // Enter Food Gallery
        if (this.player.y >= 555 && this.player.x >= 390 && this.player.x <= 510) {
            this.scene.start("FoodScene", {from: "MarineScene"});
        }
    }


}