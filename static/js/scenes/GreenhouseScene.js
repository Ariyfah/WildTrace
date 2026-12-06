class GreenhouseScene extends Phaser.Scene{
    constructor(){
        super("GreenhouseScene");
    }

    create(data = {}) {
        sessionStorage.setItem("currentScene", "GreenhouseScene");
        document.getElementById("location-name").textContent = "Flora Greenhouse";

        //Grass background
        this.cameras.main.setBackgroundColor("#a6cb8b");

        //Walking path
        this.add.rectangle(450,300,120,600,0xe9d7b3);
        this.add.rectangle(450,300,900,110,0xe9d7b3);

        this.plantBedBounds = [];
        this.interactables = [];
        this.interactionPending = false;

        // Planting beds
        this.createPlantBed(195, 140, "Flowering Plants");
        this.createPlantBed(705, 140, "Carnivorous Plants");
        this.createPlantBed(195, 460, "Forest & Mangrove Trees");
        this.createPlantBed(705, 460, "Palms & Cycads");

        // To Entrance Plaza
        this.add.rectangle(100, 300, 190, 40, 0x416b49);

        this.add.text(100, 300, "← ENTRANCE PLAZA", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        // To Birdhouse
        this.add.rectangle(450, 25, 160, 40, 0x416b49);

        this.add.text(450, 25, "BIRDHOUSE ↑", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        //Rafflesia
        this.rafflesia = this.createRafflesia(120,135);
        this.rafflesia.setScale(0.85);

        //Orchid
        this.orchid = this.createOrchid(270,135);
        this.orchid.setScale(0.65);

        //nepenthesRajah-Periuk Kera
        this.nepenthesRajah = this.createNepenthesRajah(630,135);
        this.nepenthesRajah.setScale(0.65);

        //Drosera
        this.drosera = this.createDrosera(780,135);
        this.drosera.setScale(0.50);

        //Shorea
        this.shorea = this.createShorea(120,455);
        this.shorea.setScale(0.9);

        //Mangrove
        this.mangrove = this.createMangrove(270,455);
        this.mangrove.setScale(0.7);

        //Diamond Palm
        this.diamondPalm = this.createDiamondPalm(630,455);
        this.diamondPalm.setScale(0.6);

        //Cycas
        this.cycas = this.createCycas(780,455);
        this.cycas.setScale(0.85);

        // Interactive plants
        const plants = [
            [120, 135, "Rafflesia"],
            [270, 135, "Rothschild's Orchid"],
            [630, 135, "Nepenthes Rajah"],
            [780, 135, "Drosera Burmannii"],
            [120, 455, "Shorea Kuantanensis"],
            [270, 455, "Bruguiera Hainesii"],
            [630, 455, "Diamond Joey Palm"],
            [780, 455, "Cycas Clivicola"]
        ];

        plants.forEach(([x, y, name]) => {
            this.interactables.push({
                x: x,
                y: y,
                name: name,
                action: () => this.showPlantInfo(name)
            });
        });

        // Player spawn position
        let spawnX = 50;
        let spawnY = 300;

        if (data.from === "BirdScene") {
            spawnX = 450;
            spawnY = 100;
        }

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

        this.interactHint.on("pointerdown", () => {
            this.interactWithNearest();
        });

    }

    createPlantBed(x, y, category) {

        // Planting bed collision boundary
        this.plantBedBounds.push(
            new Phaser.Geom.Rectangle(
                x - 155,
                y - 90,
                310,
                180
            )
        );

        // Shadow
        this.add.rectangle(x + 5, y + 8, 310, 180, 0x000000, 0.12);

        // Wooden border
        this.add.rectangle(x, y, 310, 180, 0x916746);

        // Soil
        this.add.rectangle(x, y, 294, 164, 0x76573d);

        // Wooden outline
        this.add.rectangle(x, y, 310, 180)
            .setStrokeStyle(4, 0x60452e);

        // Category signboard stand
        this.add.rectangle(x, y - 80, 8, 35, 0x916746);

        // Category signboard
        this.add.rectangle(x, y - 100, 280, 30, 0x416b49);

        this.add.text(x, y - 100, category, {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);
    }

//------------------------------------------------------------------------------------------------------------------
//                    PLANTS       DESIGN
//------------------------------------------------------------------------------------------------------------------
    createRafflesia(x, y) {
        const flower = this.add.container(x, y);
        const g = this.add.graphics();

        // Shadow
        g.fillStyle(0x000000, 0.15);
        g.fillEllipse(0, 15, 110, 90);

        // Five petals
        for (let i = 0; i < 5; i++) {

            const angle = Phaser.Math.DegToRad(i * 72 - 90);

            const px = Math.cos(angle) * 29;
            const py = Math.sin(angle) * 29;

            g.fillStyle(0xb94e35);
            g.fillCircle(px, py, 25);

            // Cream-coloured spots
            g.fillStyle(0xe5b18c);

            for (let j = 0; j < 12; j++) {
                const a = Math.random() * Math.PI * 2;
                const r = Math.random() * 19;

                g.fillCircle(
                    px + Math.cos(a) * r,
                    py + Math.sin(a) * r,
                    Phaser.Math.Between(2, 4)
                );
            }
        }

        // Central opening
        g.fillStyle(0x8c3927);
        g.fillCircle(0, 0, 25);

        g.fillStyle(0xd18a59);
        g.fillCircle(0, 0, 18);

        g.fillStyle(0x542b20);
        g.fillCircle(0, 0, 12);

        flower.add(g);

        // Plant name
        this.add.text(x, y + 70, "Rafflesia", {
            fontSize: "14px",
            fontStyle: "bold",
            color: "#ffffff",
            backgroundColor: "#416b49",
            padding: { x: 8, y: 4 }
        }).setOrigin(0.5);

        return flower;
    }

    createOrchid(x, y) {
        const plant = this.add.container(x, y);
        const g = this.add.graphics();

        // Shadow
        g.fillStyle(0x000000, 0.12);
        g.fillEllipse(0, 35, 110, 25);

        // Leaves
        const leaves = [];

        for (let i = 0; i < 5; i++) {
            const leaf = this.add.ellipse(
                0, 25, 15, 65, 0x518447
            );

            leaf.setAngle(-65 + i * 32);
            leaves.push(leaf);
        }

        // Stem
        g.lineStyle(4, 0x56763b);
        g.lineBetween(0, 30, 0, -30);

        // Side petals
        g.fillStyle(0xd9bd79);

        g.fillTriangle(-5, -35, -55, -5, -15, -18);
        g.fillTriangle(5, -35, 55, -5, 15, -18);

        // Upper petal
        g.fillStyle(0xede0ad);
        g.fillEllipse(0, -40, 30, 42);

        // Brown stripes
        g.lineStyle(2, 0x795039);

        for (let i = -8; i <= 8; i += 4) {
            g.lineBetween(i, -54, i / 2, -26);
        }

        g.lineBetween(-10, -28, -48, -8);
        g.lineBetween(10, -28, 48, -8);

        // Orchid pouch
        g.fillStyle(0x986342);
        g.fillEllipse(0, -17, 28, 30);

        g.fillStyle(0xc18c59);
        g.fillEllipse(0, -21, 19, 15);

        plant.add([...leaves, g]);

        // Leaf animation
        leaves.forEach(leaf => {
            this.tweens.add({
                targets: leaf,
                angle: leaf.angle + 5,
                duration: 1500,
                yoyo: true,
                repeat: -1,
                ease: "Sine.easeInOut"
            });
        });

        // Plant name
        this.add.text(x, y + 70, "Rothschild's Orchid", {
            fontSize: "12px",
            fontStyle: "bold",
            color: "#ffffff",
            backgroundColor: "#416b49",
            padding: { x: 6, y: 4 }
        }).setOrigin(0.5);

        return plant;
    }

    createNepenthesRajah(x, y) {
        const plant = this.add.container(x, y);
        const g = this.add.graphics();

        // Shadow
        g.fillStyle(0x000000, 0.12);
        g.fillEllipse(0, 40, 100, 25);

        // Leaves
        const leaves = [];

        for (let i = 0; i < 5; i++) {
            const leaf = this.add.ellipse(
                0, 20, 20, 80, 0x568c42
            );

            leaf.setAngle(-70 + i * 35);
            leaves.push(leaf);
        }

        // Pitcher body
        g.fillStyle(0x984b39);
        g.fillEllipse(0, 5, 48, 65);

        g.fillStyle(0xb76c46);
        g.fillEllipse(-7, 5, 25, 50);

        // Pitcher opening
        g.fillStyle(0x76372b);
        g.fillEllipse(0, -24, 49, 19);

        g.fillStyle(0x42251c);
        g.fillEllipse(0, -24, 35, 10);

        // Lid
        g.fillStyle(0x8b9b46);
        g.fillEllipse(8, -43, 43, 17);

        // Lid stem
        g.lineStyle(4, 0x65743b);
        g.lineBetween(20, -25, 20, -42);

        plant.add([...leaves, g]);

        // Leaf animation
        leaves.forEach(leaf => {
            this.tweens.add({
                targets: leaf,
                angle: leaf.angle + 5,
                duration: 1800,
                yoyo: true,
                repeat: -1,
                ease: "Sine.easeInOut"
            });
        });

        // Plant name
        this.add.text(x, y + 70, "Nepenthes rajah", {
            fontSize: "14px",
            fontStyle: "bold",
            color: "#ffffff",
            backgroundColor: "#416b49",
            padding: { x: 6, y: 4 }
        }).setOrigin(0.5);

        return plant;
    }

    createDrosera(x, y) {
        const plant = this.add.container(x, y);

        // Shadow
        const shadow = this.add.ellipse(
            0, 5, 135, 135, 0x000000, 0.12
        );

        plant.add(shadow);

        // Ten symmetrical outer leaves
        for (let i = 0; i < 10; i++) {

            const leaf = this.add.container(0, 0);
            const g = this.add.graphics();

            // Leaf stem
            g.fillStyle(0x8fa84c);
            g.fillTriangle(-4, 0, -7, -45, 7, -45);
            g.fillTriangle(-4, 0, 4, 0, 7, -45);

            // Spoon-shaped leaf
            g.fillEllipse(0, -60, 30, 36);

            // Leaf vein
            g.lineStyle(1.5, 0xacbd64);
            g.lineBetween(0, -5, 0, -72);

            // Red tentacles
            for (let j = 0; j < 9; j++) {

                const angle = Phaser.Math.DegToRad(
                    -210 + j * 30
                );

                const sx = Math.cos(angle) * 13;
                const sy = -60 + Math.sin(angle) * 16;

                const ex = Math.cos(angle) * 22;
                const ey = -60 + Math.sin(angle) * 25;

                g.lineStyle(1.5, 0xb84740);
                g.lineBetween(sx, sy, ex, ey);

                // Sticky droplets
                g.fillStyle(0xdb7770);
                g.fillCircle(ex, ey, 2.3);
            }

            // Small red glands
            g.fillStyle(0xb94d44);

            for (let j = 0; j < 4; j++) {
                g.fillCircle(-5, -48 - j * 7, 1.5);
                g.fillCircle(5, -48 - j * 7, 1.5);
            }

            leaf.add(g);
            leaf.setAngle(i * 36);

            plant.add(leaf);
        }

        // Five smaller inner leaves
        for (let i = 0; i < 5; i++) {

            const leaf = this.add.container(0, 0);

            const shape = this.add.ellipse(
                0, -15, 13, 32, 0xa5b95b
            );

            const vein = this.add.graphics();

            vein.lineStyle(1, 0xc0cc78);
            vein.lineBetween(0, -3, 0, -28);

            leaf.add([shape, vein]);
            leaf.setAngle(i * 72 + 18);

            plant.add(leaf);
        }

        // Centre
        plant.add(this.add.circle(0, 0, 6, 0x829d42));

        this.createPlantLabel(x, y, "Drosera burmannii");

        return plant;
    }

    createShorea(x, y) {
        const plant = this.add.container(x, y);

        // Shadow
        const shadow = this.add.ellipse(
            0, 45, 105, 22, 0x000000, 0.15
        );

        // Trunk
        const trunk = this.add.rectangle(
            0, 12, 15, 75, 0x896447
        );

        // Branches
        const branches = this.add.graphics();

        branches.lineStyle(7, 0x896447);
        branches.lineBetween(0, 0, -28, -25);
        branches.lineBetween(0, -8, 28, -30);

        // Tree canopy
        const leaves = [
            this.add.circle(-30, -25, 28, 0x48763e),
            this.add.circle(30, -25, 28, 0x48763e),
            this.add.circle(0, -48, 35, 0x5c914b),
            this.add.circle(-15, -40, 25, 0x6ca054),
            this.add.circle(20, -40, 24, 0x578947)
        ];

        plant.add([shadow, trunk, branches, ...leaves]);

        // Canopy animation
        leaves.forEach(leaf => {

            this.tweens.add({
                targets: leaf,
                x: leaf.x + 2,
                duration: 1800,
                yoyo: true,
                repeat: -1,
                ease: "Sine.easeInOut"
            });
        });

        this.createPlantLabel(x, y, "Shorea kuantanensis");

        return plant;
    }


    createMangrove(x, y) {
        const plant = this.add.container(x, y);
        const g = this.add.graphics();

        // Muddy habitat
        g.fillStyle(0x99836a);
        g.fillEllipse(0, 30, 155, 100);

        // Shallow water
        g.fillStyle(0x789f9d);
        g.fillEllipse(0, 48, 145, 65);

        // Mud around roots
        g.fillStyle(0x89725b);
        g.fillEllipse(0, 30, 100, 40);

        // Water reflections
        g.lineStyle(2, 0xb0ceca, 0.7);
        g.lineBetween(-55, 40, -30, 40);
        g.lineBetween(25, 55, 50, 55);
        g.lineBetween(-20, 70, 15, 70);

        // Knee roots
        g.lineStyle(5, 0x72533c);

        for (let i = 0; i < 3; i++) {

            const rx = 20 + i * 16;
            const ry = 38 + i * 7;

            for (const side of [-1, 1]) {

                g.beginPath();

                g.moveTo(side * (rx - 12), ry);
                g.lineTo(side * rx, ry - 17);
                g.lineTo(side * (rx + 12), ry);

                g.strokePath();
            }
        }

        // Main trunk
        g.fillStyle(0x796049);
        g.fillRect(-9, -30, 18, 75);

        // Trunk highlight
        g.fillStyle(0x987c5e);
        g.fillRect(-5, -25, 5, 65);

        // Branches
        g.lineStyle(6, 0x796049);
        g.lineBetween(0, -5, -35, -35);
        g.lineBetween(0, -15, 35, -40);

        // Canopy
        const leaves = [
            this.add.ellipse(-38, -32, 65, 35, 0x376d46),
            this.add.ellipse(38, -32, 65, 35, 0x376d46),
            this.add.ellipse(0, -52, 95, 45, 0x4c8750),
            this.add.ellipse(-22, -50, 48, 30, 0x659b59),
            this.add.ellipse(22, -50, 48, 30, 0x598f50),
            this.add.ellipse(0, -68, 50, 30, 0x70a263)
        ];

        plant.add([g, ...leaves]);

        // Canopy movement
        leaves.forEach(leaf => {

            this.tweens.add({
                targets: leaf,
                x: leaf.x + 2,
                duration: 2000,
                yoyo: true,
                repeat: -1,
                ease: "Sine.easeInOut"
            });
        });

        this.createPlantLabel(x, y, "Bruguiera hainesii");

        return plant;
    }

    createDiamondPalm(x, y) {
        const plant = this.add.container(x, y);
        const leaves = [];

        // Five broad diamond-shaped leaves
        for (let i = 0; i < 5; i++) {

            const leaf = this.add.container(0, 30);
            const g = this.add.graphics();

            // Leaf stem
            g.lineStyle(3, 0x63813e);
            g.lineBetween(0, 0, 0, -25);

            // Leaf shape
            g.fillStyle(
                i % 2 === 0 ? 0x65964b : 0x467d40
            );

            g.fillPoints([
                { x: 0, y: -100 },
                { x: -28, y: -60 },
                { x: -18, y: -35 },
                { x: 0, y: -20 },
                { x: 18, y: -35 },
                { x: 28, y: -60 }
            ], true);

            // Central vein
            g.lineStyle(2, 0xa2b96a);
            g.lineBetween(0, -22, 0, -95);

            // Side veins
            g.lineStyle(1, 0x91ae60);

            for (let j = 0; j < 5; j++) {

                const vy = -35 - j * 10;
                const vx = 22 - Math.abs(j - 2) * 4;

                g.lineBetween(0, vy, -vx, vy - 10);
                g.lineBetween(0, vy, vx, vy - 10);
            }

            leaf.add(g);
            leaf.setAngle(-65 + i * 32.5);

            leaves.push(leaf);
        }

        plant.add(leaves);

        this.animateLeaves(leaves);
        this.createPlantLabel(x, y, "Diamond Joey Palm");

        return plant;
    }

    createCycas(x, y) {
        const plant = this.add.container(x, y);

        // Short trunk
        const trunk = this.add.ellipse(
            0, 28, 26, 45, 0x826347
        );

        const leaves = [];

        // Seven fern-like fronds
        for (let i = 0; i < 7; i++) {

            const leaf = this.add.container(0, 10);
            const g = this.add.graphics();

            // Main leaf stem
            g.lineStyle(3, 0x74964b);
            g.lineBetween(0, 0, 0, -80);

            // Small leaflets
            for (let j = 0; j < 10; j++) {

                const ly = -10 - j * 6;
                const length = 23 - j * 1.5;

                g.fillStyle(
                    j % 2 === 0 ? 0x477d3d : 0x578b46
                );

                // Left leaflet
                g.fillTriangle(
                    0, ly,
                    -length, ly - 12,
                    -3, ly - 5
                );

                // Right leaflet
                g.fillTriangle(
                    0, ly,
                    length, ly - 12,
                    3, ly - 5
                );
            }

            leaf.add(g);
            leaf.setAngle(-100 + i * 33.3);

            leaves.push(leaf);
        }

        plant.add([trunk, ...leaves]);

        this.animateLeaves(leaves);
        this.createPlantLabel(x, y, "Cycas clivicola");

        return plant;
    }

// ====================================================================
// SHARED LEAF ANIMATION
// =====================================================================

    animateLeaves(leaves) {

        leaves.forEach((leaf, index) => {

            this.tweens.add({
                targets: leaf,
                angle: leaf.angle + 4,
                duration: 1500 + index * 150,
                yoyo: true,
                repeat: -1,
                ease: "Sine.easeInOut"
            });
        });
    }

// ===================================================================
// SHARED PLANT NAME LABEL
// ==================================================================

    createPlantLabel(x, y, name) {

        this.add.text(x, y + 70, name, {
            fontSize: "12px",
            fontStyle: "bold",
            color: "#ffffff",
            backgroundColor: "#416b49",
            padding: { x: 6, y: 4 }
        }).setOrigin(0.5);
    }

    async showPlantInfo(name) {
        try {
            const response = await fetch("/api/plants");
            const plants = await response.json();

            const plant = plants.find(p => p.name === name);

            if (!plant) {
                alert("Plant information not found.");
                return;
            }

            document.getElementById("plant-name").textContent =
                plant.name;

            document.getElementById("plant-scientific").textContent =
                plant.scientific_name;

            document.getElementById("plant-status").textContent =
                plant.status;

            document.getElementById("plant-location").textContent =
                plant.state;

            document.getElementById("plant-habitat").textContent =
                plant.habitat;

            document.getElementById("plant-population").textContent =
                plant.population;

            document.getElementById("plant-facts").textContent =
                plant.facts;

            document.getElementById("plant-popup").showModal();

        } catch (error) {
            console.error("Error loading plant information:", error);
        }
    }

// ===================================================================
// PLANTING BED COLLISION
// ==================================================================

    isBlocked(x, y) {
        const playerBounds = new Phaser.Geom.Rectangle(
            x - 13,
            y - 40,
            26,
            74
        );

        return this.plantBedBounds.some(bed =>
            Phaser.Geom.Intersects.RectangleToRectangle(
                playerBounds,
                bed
            )
        );
    }

// ===================================================================
// PLANT INTERACTION
// ==================================================================

    // Find the nearest interactive plant
    getNearestInteractable() {
        let nearest = null;
        let nearestDistance = 145;

        for (const object of this.interactables) {
            const distance = Phaser.Math.Distance.Between(
                this.player.x,
                this.player.y,
                object.x,
                object.y
            );

            if (distance < nearestDistance) {
                nearest = object;
                nearestDistance = distance;
            }
        }

        return nearest;
    }

    // Interact with the nearest plant
    async interactWithNearest() {
        const nearest = this.getNearestInteractable();

        if (!nearest ||
            this.interactionPending ||
            document.querySelector("dialog[open]")) {
            return;
        }

        this.interactionPending = true;

        try {
            await nearest.action();
        } finally {
            this.interactionPending = false;
        }
    }

// ===================================================================
// PLAYER MOVEMENT
// ==================================================================

    update(time, delta) {
        if (this.interactionPending || document.querySelector("dialog[open]")) return;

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

        // Check planting bed collision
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

        // Return to Entrance Plaza
        if (this.player.x <= 25 && this.player.y >= 245 && this.player.y <= 355) {
            this.scene.start("EntranceScene", {from: "GreenhouseScene"});
        }

        // Enter Birdhouse
        if (this.player.y <= 55 && this.player.x >= 390 && this.player.x <= 510) {
            this.scene.start("BirdScene", {from: "GreenhouseScene"});
        }
    }


}