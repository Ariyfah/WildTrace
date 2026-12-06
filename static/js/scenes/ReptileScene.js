class ReptileScene extends Phaser.Scene{
    constructor(){
        super("ReptileScene");
    }



    create() {
        sessionStorage.setItem("currentScene", "ReptileScene");
        document.getElementById("location-name").textContent = "Wildlife Park - Reptile Zone";

        //Grass background
        this.cameras.main.setBackgroundColor("#a6cb8b");

        //Walking path
        this.add.rectangle(450,300,120,600,0xe9d7b3);
        this.add.rectangle(450,300,900,110,0xe9d7b3);

        // Return to Forest Zone
        this.add.rectangle(450, 575, 190, 40, 0x416b49);

        this.add.text(450, 575, "FOREST ZONE ↓", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        this.enclosureBounds = [];
        this.interactables = [];
        this.interactionPending = false;

        // Animal enclosure
        this.createEnclosure(180, 140, "Asian Giant Tortoise");
        this.createTortoiseHabitat(180,140);

        this.createEnclosure(720, 140, "Malayan Gharial");
        this.createGharialHabitat(720,140);

        //Turtle
        this.tortoise = this.createTortoise(180, 140);
        this.tortoise.setScale(0.55);
        this.moveTortoise();

        //Gharial
        this.gharial = this.createGharial(720,140);
        this.gharial.setScale(0.55);
        this.moveGharial();


        // Human visitor 
        this.player = this.add.container(450, 500);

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
    createTortoiseHabitat(x,y){
        //Forest ground
        this.add.ellipse(x,y-5,185,125,0xb4c18a);

        // Muddy ground
        this.add.ellipse(x - 15, y + 15, 130, 75, 0xb39b76);

        // Shallow pond
        this.add.ellipse(x + 60, y - 25, 55, 35, 0x75b6ca);
        this.add.ellipse(x + 60, y - 25, 40, 23, 0x91cbd8);

        // Tree
        this.add.rectangle(x - 65, y - 30, 10, 35, 0x916746);
        this.add.circle(x - 65, y - 50, 22, 0x508b53);
        this.add.circle(x - 75, y - 55, 14, 0x69a465);

        // Bushes
        this.add.circle(x - 70, y + 35, 15, 0x648f50);
        this.add.circle(x - 55, y + 38, 12, 0x7da65d);

        // Fallen log
        this.add.rectangle(
            x + 15, y - 40, 45, 12, 0x916746
        ).setAngle(-15);

        // Rocks
        this.add.ellipse(x + 65, y + 35, 25, 15, 0x8b9284);
        this.add.ellipse(x + 45, y + 40, 18, 12, 0xa4aa98);

        // Fallen leaves
        for (let i = 0; i < 8; i++) {
            this.add.ellipse(
                x + Phaser.Math.Between(-75, 75),
                y + Phaser.Math.Between(-35, 45),
                8, 4, 0x9c874d
            ).setAngle(Phaser.Math.Between(0, 180));
        }
    }

    createGharialHabitat(x, y) {
        // Wetland ground
        this.add.rectangle(
            x, y - 15, 200, 130, 0xb4c18a
        );

        // Muddy riverbank
        this.add.ellipse(
            x, y - 5, 190, 120, 0xb39b76
        );

        // Freshwater swamp
        this.add.ellipse(
            x + 10, y + 5, 175, 90, 0x729f9b
        );

        // Water surface
        this.add.ellipse(
            x + 10, y + 5, 150, 70, 0x8ab8b2
        );

        // Water reflections
        for (let i = 0; i < 4; i++) {
            this.add.ellipse(
                x - 45 + i * 35,
                y - 15,
                25, 3,
                0xffffff, 0.25
            );
        }

        // Tall wetland grass
        for (let j = 0; j < 2; j++) {
            for (let i = 0; i < 5; i++) {
                this.add.ellipse(
                    x - 75 + j * 145 + i * 4,
                    y + 30,
                    5, 35,
                    0x648f50
                ).setAngle(-20 + i * 10);
            }
        }

        // Tree
        this.add.rectangle(x - 70, y - 40, 10, 30, 0x916746);
        this.add.circle(x - 70, y - 55, 20, 0x508b53);
        this.add.circle(x - 60, y - 50, 14, 0x69a465);

        // Fallen log
        this.add.rectangle(
            x + 45, y - 45, 50, 12, 0x916746
        ).setAngle(10);

        // Rocks
        this.add.ellipse(x - 45, y + 40, 25, 12, 0x879487);
        this.add.ellipse(x + 40, y + 40, 20, 10, 0xa0aa95);
    }



//------------------------------------------------------------------------------
//            ANIMALS'     MOVEMENT
//------------------------------------------------------------------------------
    moveTortoise() {
        const targetX = Phaser.Math.Between(135, 225);
        const targetY = Phaser.Math.Between(105, 165);

        this.tortoise.setScale(
            targetX > this.tortoise.x ? -0.55 : 0.55,
            0.55
        );

        this.tweens.add({
            targets: this.tortoise,
            x: targetX,
            y: targetY,
            duration: 6000,
            delay: 1000,
            ease: "Linear",
            onComplete: () => this.moveTortoise()
        });
    }

    moveGharial() {
        if (!this.gharial) return;

        const targetX = Phaser.Math.Between(705, 735);
        const targetY = Phaser.Math.Between(115, 165);

        this.gharial.setScale(
            targetX > this.gharial.x ? -0.55 : 0.55,
            0.55
        );

        this.tweens.add({
            targets: this.gharial,
            x: targetX,
            y: targetY,
            duration: 5000,
            delay: 1500,
            ease: "Sine.easeInOut",
            onComplete: () => this.moveGharial()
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
    createTortoise(x, y) {
        const tortoise = this.add.container(x, y);
        const g = this.add.graphics();

        // Shadow
        g.fillStyle(0x000000, 0.1);
        g.fillEllipse(0, 28, 110, 16);

        // Back legs
        g.fillStyle(0x626653);
        g.fillEllipse(-25, 15, 20, 30);
        g.fillEllipse(30, 15, 20, 30);

        // Tail
        g.fillTriangle(40, 0, 62, 12, 40, 15);

        // Neck and head
        g.fillStyle(0x858975);
        g.fillEllipse(-45, 5, 35, 20);
        g.fillEllipse(-62, 0, 28, 23);

        // Shell
        g.fillStyle(0x49483c);
        g.fillEllipse(0, -10, 100, 65);

        // Shell pattern
        g.fillStyle(0x69644d);
        g.fillEllipse(0, -15, 32, 30);
        g.fillEllipse(-30, -12, 25, 28);
        g.fillEllipse(30, -12, 25, 28);
        g.fillEllipse(-17, -32, 25, 15);
        g.fillEllipse(17, -32, 25, 15);
        g.fillEllipse(0, 8, 35, 15);

        // Front legs
        g.fillStyle(0x858975);
        g.fillEllipse(-33, 20, 23, 32);
        g.fillEllipse(33, 20, 23, 32);

        // Eye
        g.fillStyle(0x252525);
        g.fillCircle(-68, -4, 2.5);

        tortoise.add(g);

        return tortoise;
    }

    createGharial(x, y) {
        const gharial = this.add.container(x, y);
        const g = this.add.graphics();

        const bodyColor = 0x77765a;
        const darkColor = 0x50543c;
        const legColor = 0x62634a;

        // Curved tail
        g.fillStyle(legColor);
        g.beginPath();
        g.moveTo(28, -15);
        g.lineTo(65, -15);
        g.lineTo(90, -5);
        g.lineTo(115, 20);
        g.lineTo(140, 25);
        g.lineTo(150, 17);
        g.lineTo(137, 37);
        g.lineTo(115, 38);
        g.lineTo(85, 18);
        g.lineTo(55, 12);
        g.lineTo(28, 17);
        g.closePath();
        g.fillPath();


        // Four short legs
        for (const side of [-1, 1]) {
            g.lineStyle(10, legColor);

            // Front leg
            g.beginPath();
            g.moveTo(-25, side * 10);
            g.lineTo(-38, side * 25);
            g.lineTo(-55, side * 23);
            g.strokePath();

            // Back leg
            g.beginPath();
            g.moveTo(25, side * 10);
            g.lineTo(40, side * 23);
            g.lineTo(22, side * 32);
            g.strokePath();

            // Toes
            g.lineStyle(2.5, legColor);

            for (let i = 0; i < 3; i++) {
                g.lineBetween(
                    -55, side * 23,
                    -65, side * (17 + i * 6)
                );

                g.lineBetween(
                    22, side * 32,
                    12, side * (26 + i * 6)
                );
            }
        }

        // Long main body
        g.fillStyle(bodyColor);
        g.fillEllipse(0, 0, 115, 43);

        // Shoulders
        g.fillEllipse(-35, 0, 45, 34);

        // Head
        g.fillEllipse(-55, 0, 40, 26);

        // Long narrow snout
        g.fillStyle(0x858467);
        g.fillTriangle(-60, -9, -125, -4, -125, 4);
        g.fillTriangle(-60, -9, -125, 4, -60, 9);
        g.fillEllipse(-124, 0, 10, 9);

        // Back scales
        g.fillStyle(darkColor);

        for (let i = 0; i < 9; i++) {
            for (const side of [-1, 1]) {
                const sx = -35 + i * 9;

                g.fillTriangle(
                    sx, side * 3,
                    sx + 7, side * 8,
                    sx, side * 14
                );
            }
        }

        // Central ridge
        g.lineStyle(2, 0x9b9877);
        g.lineBetween(-38, 0, 45, 0);

        // Eyes
        g.fillStyle(0xb4a46b);
        g.fillCircle(-62, -9, 4);
        g.fillCircle(-62, 9, 4);

        g.fillStyle(0x252525);
        g.fillCircle(-63, -9, 2);
        g.fillCircle(-63, 9, 2);

        // Nostrils
        g.fillStyle(0x454835);
        g.fillCircle(-124, -2, 1.5);
        g.fillCircle(-124, 2, 1.5);

        gharial.add(g);

        return gharial;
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

        // Return to Wildlife - Forest Zone
        if (this.player.y >= 555 && this.player.x >= 390 && this.player.x <= 510) {
            this.scene.start("WildlifeScene", {from: "ReptileScene"});
        }
    }


}