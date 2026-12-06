class BirdScene extends Phaser.Scene{
    constructor(){
        super("BirdScene");
    }



    create(data = {}) {
        sessionStorage.setItem("currentScene", "BirdScene");
        document.getElementById("location-name").textContent = "Wildlife Park - Birdhouse";

        //Grass background
        this.cameras.main.setBackgroundColor("#a6cb8b");

        //Walking path
        this.add.rectangle(450,300,120,600,0xe9d7b3);
        this.add.rectangle(450,300,900,110,0xe9d7b3);

        // Return to Forest Zone
        this.add.rectangle(100, 300, 190, 40, 0x416b49);

        this.add.text(100, 300, "← FOREST ZONE ", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        //To Greenhouse
        this.add.rectangle(450, 575, 190, 40, 0x416b49);

        this.add.text(450, 575, "GREENHOUSE ↓", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        this.enclosureBounds = [];
        this.interactables = [];
        this.interactionPending = false;

        //Animal enclosure
        this.createEnclosure(180,140,"Rhinoceros Hornbill");
        this.createHornbillHabitat(180,140);

        this.createEnclosure(720,140,"Milky Stork");
        this.createStorkHabitat(720, 140);

        // Milky Stork
        this.stork = this.createMilkyStork(720, 140);
        this.stork.setScale(0.70);
        this.moveStork();

        // Hornbill
        this.hornbill = this.createHornbill(180, 140);
        this.hornbill.setScale(0.50);   
        this.moveHornbill();


        // Player spawn position
        let spawnX = 50;
        let spawnY = 300;

        if (data.from === "GreenhouseScene") {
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
            .setStrokeStyle(5, 0x916746);

        // Animal name board
        this.add.rectangle(x, y + 70, 180, 28, 0x416b49);

        this.add.text(x, y + 70, name, {
            fontSize: "14px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        const clickArea = this.add.zone(x, y, 210, 170);
        clickArea.setInteractive({
            useHandCursor: true
        });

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
    createHornbillHabitat(x, y) {
        // Forest ground
        this.add.ellipse(x, y, 170, 110, 0xadc18a);

        // Trees
        for (const offset of [-65, 65]) {
            this.add.rectangle(
                x + offset, y - 15, 12, 85, 0x916746
            );

            this.add.circle(
                x + offset, y - 50, 25, 0x508b53
            );

            this.add.circle(
                x + offset - 8, y - 55, 16, 0x69a465
            );
        }

        // Branch for the hornbill
        this.add.rectangle(x, y + 5, 140, 10, 0x795548);

        // Bushes
        this.add.circle(x - 65, y + 40, 15, 0x42754a);
        this.add.circle(x - 48, y + 35, 12, 0x69a465);
        this.add.circle(x + 65, y + 40, 17, 0x508b53);

        // Rocks
        this.add.ellipse(x + 30, y + 40, 25, 15, 0x92988b);
    }

    createStorkHabitat(x, y) {
        // Muddy ground
        this.add.ellipse(x, y, 170, 110, 0xb5a184);

        // Shallow pond
        this.add.ellipse(x + 20, y + 5, 125, 85, 0x7eb9c4);
        this.add.ellipse(x + 20, y + 5, 105, 65, 0x96cdd5);

        // Water plants
        for (let i = 0; i < 5; i++) {
            this.add.ellipse(
                x - 65 + i * 8,
                y + 25,
                6, 25,
                0x508b53
            ).setAngle(-15 + i * 8);
        }

        // Rocks
        this.add.ellipse(x + 70, y - 40, 25, 15, 0x92988b);
        this.add.ellipse(x + 55, y - 35, 18, 12, 0xa5a99d);

        // Bushes
        this.add.circle(x - 70, y - 40, 18, 0x508b53);
        this.add.circle(x - 55, y - 45, 13, 0x69a465);
    }

//------------------------------------------------------------------------------
//            ANIMALS'     MOVEMENT
//------------------------------------------------------------------------------
    moveStork() {
        const targetX = Phaser.Math.Between(665, 775);
        const targetY = Phaser.Math.Between(115, 160);

        // Change direction
        this.stork.setScale(
            targetX > this.stork.x ? -0.70 : 0.70,
            0.70
        );

        // Slow movement
        this.tweens.add({
            targets: this.stork,
            x: targetX,
            y: targetY,
            duration: 3500,
            delay: 1000,
            ease: "Sine.easeInOut",
            onComplete: () => {
                this.moveStork();
            }
        });
    }

    moveHornbill(){
        const targetX = Phaser.Math.Between(140, 220);

        // Change direction
        this.hornbill.setScale(
            targetX > this.hornbill.x ? 0.70 : -0.70,
            0.70
        );

        this.tweens.add({
            targets: this.hornbill,
            x: targetX,
            duration: 2000,
            delay: 1500,
            ease: "Sine.easeInOut",
            onComplete: () => {
                this.moveHornbill();
            }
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
    createMilkyStork(x, y) {
        const stork = this.add.container(x, y);
        const g = this.add.graphics();

        // Shadow
        g.fillStyle(0x000000, 0.1);
        g.fillEllipse(0, 43, 65, 12);

        // Long legs
        g.lineStyle(4, 0xd88b82);
        g.lineBetween(-10, 10, -10, 40);
        g.lineBetween(8, 10, 8, 40);

        // Feet
        g.lineBetween(-10, 40, -20, 43);
        g.lineBetween(8, 40, -2, 43);

        // Black tail
        g.fillStyle(0x303030);
        g.fillEllipse(28, 0, 35, 17);

        // White body
        g.fillStyle(0xf5f3e8);
        g.fillEllipse(0, 0, 65, 40);

        // Folded wing
        g.fillStyle(0x333333);
        g.fillEllipse(12, 2, 35, 22);

        // Long neck
        g.fillStyle(0xf5f3e8);
        g.fillEllipse(-24, -23, 17, 50);

        // Head
        g.fillCircle(-27, -45, 12);

        // Pink facial skin
        g.fillStyle(0xe6a095);
        g.fillCircle(-33, -45, 7);

        // Yellow beak
        g.fillStyle(0xe8b33e);
        g.fillTriangle(-36, -49, -65, -43, -36, -40);

        // Eye
        g.fillStyle(0x222222);
        g.fillCircle(-32, -47, 2.5);

        stork.add(g);

        return stork;
    }

    createHornbill(x, y) {
        const hornbill = this.add.container(x, y);

        // Tail
        const tail = this.add.rectangle(-30, 20, 42, 16, 0xfff9e8)
            .setAngle(-40);

        const tailStripe = this.add.rectangle(-34, 23, 10, 16, 0x25282c)
            .setAngle(-40);

        // Legs
        const leg1 = this.add.rectangle(-8, 28, 4, 16, 0x77746b);
        const leg2 = this.add.rectangle(8, 28, 4, 16, 0x77746b);

        // Body and wing
        const body = this.add.ellipse(0, 0, 65, 48, 0x25282c);
        const wing = this.add.ellipse(-8, 2, 40, 27, 0x42464b);

        // Neck and head
        const neck = this.add.ellipse(20, -20, 28, 45, 0x25282c);
        const head = this.add.circle(28, -35, 17, 0x25282c);

        // Beak
        const beak = this.add.triangle(
            58, -32, 0, 0, 48, 15, 0, 22, 0xf6c343
        );

        // Horn above beak
        const horn = this.add.ellipse(48, -47, 34, 15, 0xe68b29)
            .setAngle(-20);

        // Eye
        const eye = this.add.circle(32, -39, 4, 0xd45b36);
        const pupil = this.add.circle(33, -39, 2, 0x111111);

        hornbill.add([
            tail, tailStripe, leg1, leg2,
            body, wing, neck, head,
            beak, horn, eye, pupil
        ]);

        return hornbill;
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

        // To Wildlife - Forest Zone
        if (this.player.x <= 25 && this.player.y >= 245 && this.player.y <= 355) {
            this.scene.start("WildlifeScene", {from: "BirdScene"});
        }

        // To Greenhouse
        if (this.player.y >= 555 && this.player.x >= 390 && this.player.x <= 510) {
            this.scene.start("GreenhouseScene", {from: "BirdScene"});
        }
    }


}