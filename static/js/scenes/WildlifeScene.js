class WildlifeScene extends Phaser.Scene{
    constructor(){
        super("WildlifeScene");
    }

    create(data = {}) {
        sessionStorage.setItem("currentScene", "WildlifeScene");
        document.getElementById("location-name").textContent = "Wildlife Park - Forest Zone";

        //Grass background
        this.cameras.main.setBackgroundColor("#a6cb8b");

        //Walking path
        this.add.rectangle(450,300,120,600,0xe9d7b3);
        this.add.rectangle(450,300,900,110,0xe9d7b3);

        // Return to Entrance Plaza
        this.add.rectangle(450, 575, 190, 40, 0x416b49);

        this.add.text(450, 575, "ENTRANCE PLAZA ↓", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        //To Reptile Zone
        this.add.rectangle(450, 25, 160, 40, 0x416b49);

        this.add.text(450, 25, "REPTILE ZONE ↑", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        //To Birdhouse
        this.add.rectangle(810, 300, 170, 40, 0x416b49);

        this.add.text(810, 300, "BIRDHOUSE →", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        //To Marine Zone
        this.add.rectangle(100, 300, 190, 40, 0x416b49);

        this.add.text(100, 300, "← MARINE ZONE", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        this.enclosureBounds = [];
        this.interactables = [];
        this.interactionPending = false;

        //Animal enclosure
        this.createEnclosure(180,140,"Malayan Tiger");
        this.createTigerHabitat(180,140);

        this.createEnclosure(720,140,"Asian Elephant");
        this.createElephantHabitat(720, 140);

        this.createEnclosure(180,460,"Malayan Tapir");
        this.createTapirHabitat(180, 460);

        this.createEnclosure(720,460,"Bornean Orangutan");
        this.createOrangutanHabitat(720, 460);

        // Malayan Tiger
        this.tiger = this.createTiger(180, 130);
        this.tiger.setScale(0.75);
        this.moveTiger();

        //Elephant
        this.elephant = this.createElephant(720, 130);
        this.moveElephant();

        //Tapir
        this.tapir = this.createTapir(180, 450);
        this.tapir.setScale(0.65);
        this.moveTapir();

        //Orangutan
        this.orangutan = this.createOrangutan(720, 450);
        this.orangutan.setScale(0.35);
        this.moveOrangutan();

        // Player spawn position
        let spawnX = 450;
        let spawnY = 500;

        if (data.from === "ReptileScene") {
            spawnX = 450;
            spawnY = 100;
        } else if (data.from === "MarineScene") {
            spawnX = 50;
            spawnY = 300;
        } else if (data.from === "BirdScene") {
            spawnX = 850;
            spawnY = 300;
        }

        this.player = this.add.container(spawnX, spawnY);
        const body = this.add.rectangle(0, 0, 26, 36, 0x3273c8);
        const head = this.add.circle(0, -27, 13, 0xf2c49b);
        const legs = this.add.rectangle(0, 25, 20, 18, 0x30394a);

        this.player.add([legs, body, head]);

        // Keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = this.input.keyboard.addKeys("W,A,S,D,E");

        this.interactHint = this.add.text(450,570,"Press E to interact",{
            fontSize: "16px",
            color: "#ffffff",
            backgroundColor: "#244b35",
            padding: {x:12,y:6}
        }).setOrigin(0.5).setDepth(100).setVisible(false).setInteractive({useHandCursor:true});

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
    createTigerHabitat(x, y) {
        // Ground
        this.add.ellipse(x, y, 155, 100, 0xb5c68d);

        // Small pond
        this.add.ellipse(x + 65, y + 30, 50, 30, 0x7eb9c4);
        this.add.ellipse(x + 65, y + 30, 38, 20, 0x96cdd5);

        // Tree
        this.add.rectangle(x - 65, y - 35, 9, 25, 0x916746);
        this.add.circle(x - 65, y - 50, 20, 0x508b53);
        this.add.circle(x - 72, y - 55, 12, 0x69a465);

        // Rocks
        this.add.ellipse(x + 65, y - 50, 25, 15, 0x92988b);
        this.add.ellipse(x + 48, y - 45, 15, 10, 0xa5a99d);

        // Bushes
        this.add.circle(x - 70, y + 35, 13, 0x508b53);
        this.add.circle(x - 55, y + 38, 10, 0x69a465);
    }

    createElephantHabitat(x, y) {
        // Mud area
        this.add.ellipse(x - 20, y + 10, 130, 80, 0xb49a75);

        // Water pond
        this.add.ellipse(x + 60, y - 35, 65, 45, 0x7eb9c4);
        this.add.ellipse(x + 60, y - 35, 50, 30, 0x96cdd5);

        // Tree
        this.add.rectangle(x - 75, y - 35, 10, 30, 0x916746);
        this.add.circle(x - 75, y - 50, 22, 0x508b53);
        this.add.circle(x - 82, y - 55, 13, 0x69a465);

        // Rocks
        this.add.ellipse(x + 70, y + 35, 25, 15, 0x92988b);
        this.add.ellipse(x + 55, y + 40, 18, 10, 0xa5a99d);
    }
    
    createTapirHabitat(x, y) {
        // Forest ground
        this.add.ellipse(x, y, 155, 100, 0xadc18a);

        // Water pond
        this.add.ellipse(x + 60, y + 25, 65, 40, 0x7eb9c4);
        this.add.ellipse(x + 60, y + 25, 50, 28, 0x96cdd5);

        // Trees
        this.add.rectangle(x - 65, y - 35, 10, 25, 0x916746);
        this.add.circle(x - 65, y - 50, 22, 0x508b53);
        this.add.circle(x - 73, y - 55, 13, 0x69a465);

        this.add.rectangle(x + 65, y - 35, 9, 25, 0x916746);
        this.add.circle(x + 65, y - 50, 20, 0x508b53);

        // Dense bushes
        this.add.circle(x - 70, y + 30, 15, 0x42754a);
        this.add.circle(x - 52, y + 35, 12, 0x69a465);
        this.add.circle(x - 65, y + 45, 10, 0x508b53);

        // Fallen log
        this.add.rectangle(x + 15, y - 45, 40, 10, 0x916746)
            .setAngle(-15);
    }

    createOrangutanHabitat(x, y) {
        // Forest ground
        this.add.ellipse(x, y, 160, 110, 0xadc18a);

        // Trees
        for (const offset of [-65, 65]) {
            this.add.rectangle(
                x + offset, y - 20, 13, 65, 0x916746
            );

            this.add.circle(
                x + offset, y - 50, 25, 0x508b53
            );

            this.add.circle(
                x + offset - 8, y - 55, 15, 0x69a465
            );
        }

        // Rope between trees
        const rope = this.add.graphics();

        rope.lineStyle(4, 0x806344);
        rope.beginPath();
        rope.moveTo(x - 65, y - 30);
        rope.lineTo(x - 30, y - 15);
        rope.lineTo(x, y - 10);
        rope.lineTo(x + 30, y - 15);
        rope.lineTo(x + 65, y - 30);
        rope.strokePath();

        // Wooden platform
        this.add.rectangle(x + 55, y + 15, 7, 40, 0x795548);
        this.add.rectangle(x + 55, y - 5, 50, 12, 0xb18b60);

        // Bushes
        this.add.circle(x - 65, y + 35, 15, 0x42754a);
        this.add.circle(x - 48, y + 40, 12, 0x69a465);

        // Fallen log
        this.add.rectangle(x + 55, y + 40, 40, 12, 0x916746)
            .setAngle(-15);
    }

//------------------------------------------------------------------------------
//            ANIMALS'     MOVEMENT
//------------------------------------------------------------------------------

    moveTiger() {
        const targetX = Phaser.Math.Between(150, 210);
        const targetY = Phaser.Math.Between(100, 150);

        // Change direction
        this.tiger.setScale(
            targetX > this.tiger.x ? -0.75 : 0.75,
            0.75
        );

        this.tweens.add({
            targets: this.tiger,
            x: targetX,
            y: targetY,
            duration: 2500,
            ease: "Sine.easeInOut",
            onComplete: () => {
                this.moveTiger();
            }
        });
    }

    moveElephant() {
        const targetX = Phaser.Math.Between(705, 735);
        const targetY = Phaser.Math.Between(115, 150);

        // Change direction
        this.elephant.setScale(
            targetX > this.elephant.x ? -1 : 1,
            1
        );

        // Move slowly
        this.tweens.add({
            targets: this.elephant,
            x: targetX,
            y: targetY,
            duration: 4000,
            ease: "Sine.easeInOut",
            onComplete: () => {
                this.moveElephant();
            }
        });
    }

    moveTapir() {
        const targetX = Phaser.Math.Between(140, 220);
        const targetY = Phaser.Math.Between(410, 485);

        // Change direction while maintaining its size
        this.tapir.setScale(
            targetX > this.tapir.x ? -0.65 : 0.65,
            0.65
        );

        // Random movement
        this.tweens.add({
            targets: this.tapir,
            x: targetX,
            y: targetY,
            duration: 3500,
            ease: "Sine.easeInOut",
            onComplete: () => {
                this.moveTapir();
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

    moveOrangutan() {
        const targetX = Phaser.Math.Between(665, 775);
        const targetY = Phaser.Math.Between(415, 485);

        this.tweens.add({
            targets: this.orangutan,
            x: targetX,
            y: targetY,
            duration: 3000,
            delay: 1500,
            ease: "Sine.easeInOut",
            onComplete: () => {
                this.moveOrangutan();
            }
        });
    }
//-------------------------------------------------------------------------------------------------
//                   ANIMAL        DESIGNS
//-------------------------------------------------------------------------------------------------

    createTiger(x, y) {
        const tiger = this.add.container(x, y);

        const orange = 0xe89a32;
        const darkOrange = 0xc77b24;
        const black = 0x292522;
        const white = 0xffedcf;

        // Shadow
        const shadow = this.add.ellipse(
            0, 35, 125, 18, 0x000000, 0.12
        );

        // Tail
        const tail = this.add.graphics();

        tail.lineStyle(9, orange);
        tail.beginPath();
        tail.moveTo(0, 0);
        tail.lineTo(18, 5);
        tail.lineTo(30, -5);
        tail.lineTo(36, -20);
        tail.strokePath();

        tail.lineStyle(9, black);
        tail.lineBetween(12, 3, 17, 5);
        tail.lineBetween(25, 0, 29, -4);
        tail.lineBetween(33, -13, 36, -20);

        tail.setPosition(45, -5);

        // Create animated legs
        const createLeg = (lx, ly, color) => {
            const leg = this.add.container(lx, ly);
            const g = this.add.graphics();

            g.fillStyle(color);
            g.fillRoundedRect(-8, 0, 16, 30, 6);

            // Leg stripes
            g.fillStyle(black);
            g.fillRect(-8, 7, 16, 4);
            g.fillRect(-8, 17, 16, 4);

            // Paw
            g.fillStyle(white);
            g.fillEllipse(0, 29, 20, 12);

            leg.add(g);

            return leg;
        };

        // Far legs
        const farFrontLeg = createLeg(-30, 0, darkOrange);
        const farBackLeg = createLeg(30, 0, darkOrange);

        // Body
        const body = this.add.graphics();

        body.fillStyle(orange);
        body.fillEllipse(0, -8, 105, 49);

        // White belly
        body.fillStyle(white);
        body.fillEllipse(0, 7, 78, 17);

        // Body stripes
        body.fillStyle(black);

        for (const sx of [-32, -12, 10, 30]) {
            body.fillTriangle(
                sx - 7, -29,
                sx + 5, -29,
                sx + 2, 3
            );

            body.fillTriangle(
                sx + 2, 12,
                sx + 11, 10,
                sx + 7, -6
            );
        }

        // Near legs
        const frontLeg = createLeg(-33, 5, orange);
        const backLeg = createLeg(32, 5, orange);

        // Head
        const head = this.add.graphics();

        // Ears
        head.fillStyle(black);
        head.fillCircle(-53, -39, 10);
        head.fillCircle(-32, -39, 9);

        head.fillStyle(white);
        head.fillCircle(-53, -39, 5);
        head.fillCircle(-32, -39, 4);

        // Main head
        head.fillStyle(orange);
        head.fillEllipse(-47, -20, 47, 43);

        // White cheeks
        head.fillStyle(white);
        head.fillEllipse(-52, -7, 36, 23);
        head.fillEllipse(-64, -12, 24, 20);

        // Forehead stripes
        head.fillStyle(black);

        head.fillTriangle(
            -61, -35,
            -53, -37,
            -55, -23
        );

        head.fillTriangle(
            -48, -39,
            -40, -37,
            -45, -24
        );

        head.fillTriangle(
            -30, -27,
            -27, -19,
            -43, -20
        );

        head.fillTriangle(
            -29, -12,
            -30, -5,
            -43, -10
        );

        // Eye
        head.fillStyle(black);
        head.fillCircle(-57, -24, 3.5);

        head.fillStyle(0xffffff);
        head.fillCircle(-58, -25, 1);

        // Nose
        head.fillStyle(black);
        head.fillEllipse(-73, -13, 9, 7);

        // Mouth
        head.lineStyle(1.5, black);
        head.lineBetween(-73, -9, -69, -4);
        head.lineBetween(-69, -4, -61, -4);

        // Whiskers
        head.lineStyle(1, 0x625044);
        head.lineBetween(-65, -8, -81, -10);
        head.lineBetween(-65, -5, -81, -3);
        head.lineBetween(-64, -2, -77, 3);

        tiger.add([
            shadow,
            tail,
            farFrontLeg,
            farBackLeg,
            body,
            frontLeg,
            backLeg,
            head
        ]);

        // Walking animation
        this.tweens.add({
            targets: [frontLeg, farBackLeg],
            angle: { from: -12, to: 12 },
            duration: 350,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut"
        });

        this.tweens.add({
            targets: [backLeg, farFrontLeg],
            angle: { from: 12, to: -12 },
            duration: 350,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut"
        });

        // Tail animation
        this.tweens.add({
            targets: tail,
            angle: { from: -12, to: 12 },
            duration: 650,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut"
        });

        return tiger;
    }

    createElephant(x, y) {
        const elephant = this.add.container(x, y);

        // Shadow
        const shadow = this.add.ellipse(0, 32, 110, 18, 0x000000, 0.1);

        // Back legs
        const backLeg1 = this.add.rectangle(-30, 15, 16, 35, 0x777d80);
        const backLeg2 = this.add.rectangle(25, 15, 16, 35, 0x777d80);

        // Body
        const body = this.add.ellipse(0, -5, 100, 60, 0x92999c);

        // Front legs
        const frontLeg1 = this.add.rectangle(-35, 20, 18, 35, 0x92999c);
        const frontLeg2 = this.add.rectangle(30, 20, 18, 35, 0x92999c);

        // Head
        const head = this.add.ellipse(-48, -12, 45, 45, 0x92999c);

        // Ear
        const ear = this.add.ellipse(-32, -10, 25, 35, 0x80878a);

        // Trunk
        const trunk = this.add.graphics();
        trunk.lineStyle(13, 0x92999c, 1);
        trunk.beginPath();
        trunk.moveTo(-65, -5);
        trunk.lineTo(-72, 20);
        trunk.lineTo(-82, 25);
        trunk.strokePath();

        // Eye
        const eye = this.add.circle(-57, -18, 2.5, 0x252525);

        elephant.add([
            shadow, backLeg1, backLeg2,
            body, frontLeg1, frontLeg2,
            head, ear, trunk, eye
        ]);

        return elephant;
    }

    createTapir(x, y) {
        const tapir = this.add.container(x, y);
        const g = this.add.graphics();

        const black = 0x333638;
        const white = 0xe3e2da;

        // Shadow
        g.fillStyle(0x000000, 0.1);
        g.fillEllipse(0, 33, 115, 15);

        // Far legs
        g.fillStyle(0x252729);
        g.fillRoundedRect(-34, 5, 15, 29, 5);
        g.fillRoundedRect(33, 5, 15, 29, 5);

        // Body
        g.fillStyle(white);
        g.fillEllipse(8, -5, 108, 50);

        // Black shoulders and neck
        g.fillStyle(black);
        g.fillEllipse(-30, -7, 52, 47);

        // Near legs
        g.fillRoundedRect(-36, 9, 17, 27, 5);
        g.fillRoundedRect(32, 9, 19, 27, 5);

        // Short tail
        g.fillRoundedRect(57, -7, 9, 6, 3);

        // Head
        g.fillEllipse(-51, -17, 34, 30);

        // Curved snout
        g.fillEllipse(-65, -8, 25, 21);
        g.fillEllipse(-73, 0, 16, 24);

        // Ear with white edges
        g.fillStyle(white);
        g.fillEllipse(-45, -32, 13, 17);

        g.fillStyle(black);
        g.fillEllipse(-45, -31, 9, 12);

        // Eye
        g.fillStyle(0x111111);
        g.fillCircle(-58, -20, 2.5);

        // Eye highlight
        g.fillStyle(0xffffff);
        g.fillCircle(-58.5, -20.5, 0.8);

        // Nostril
        g.fillStyle(0x151515);
        g.fillEllipse(-78, 7, 5, 3);

        tapir.add(g);

        return tapir;
    }

    createOrangutan(x, y) {
        const orangutan = this.add.container(x, y);
        const g = this.add.graphics();

        const fur = 0xb65327;
        const darkFur = 0x93401f;
        const skin = 0xc9a47b;

        // Shadow
        g.fillStyle(0x000000, 0.1);
        g.fillEllipse(0, 88, 170, 20);

        // Body
        g.fillStyle(darkFur);
        g.fillEllipse(0, 25, 100, 116);

        g.fillStyle(fur);
        g.fillEllipse(0, 20, 78, 86);

        // Legs
        g.fillStyle(0xa44923);
        g.fillEllipse(-35, 57, 50, 54);
        g.fillEllipse(35, 57, 50, 54);

        // Long arms
        for (const side of [-1, 1]) {
            g.fillStyle(fur);

            g.fillEllipse(side * 48, 0, 48, 65);
            g.fillEllipse(side * 65, 35, 42, 75);

            // Fur edges
            for (let i = 0; i < 3; i++) {
                g.fillTriangle(
                    side * (78 + i * 2), 25 + i * 15,
                    side * 90, 40 + i * 15,
                    side * 72, 45 + i * 15
                );
            }

            // Hands
            g.fillStyle(skin);
            g.fillEllipse(side * 69, 79, 44, 26);

            // Fingers
            for (let i = 0; i < 4; i++) {
                g.fillRoundedRect(
                    side * 69 - 18 + i * 10,
                    75, 10, 17, 5
                );
            }

            // Feet
            g.fillEllipse(side * 29, 78, 36, 22);

            // Toes
            g.lineStyle(1.5, 0xa78560);
            for (let i = 0; i < 3; i++) {
                const toeX = side * 29 - 9 + i * 9;
                g.lineBetween(toeX, 76, toeX, 85);
            }
        }

        // Head
        g.fillStyle(fur);
        g.fillEllipse(0, -39, 86, 94);

        // Cheeks
        g.fillStyle(darkFur);
        g.fillEllipse(-23, -36, 32, 52);
        g.fillEllipse(23, -36, 32, 52);

        // Face
        g.fillStyle(skin);
        g.fillEllipse(-13, -43, 38, 53);
        g.fillEllipse(13, -43, 38, 53);
        g.fillEllipse(0, -18, 66, 48);

        // Muzzle
        g.fillStyle(0xd2b18a);
        g.fillEllipse(0, -15, 56, 44);

        // Hair
        g.fillStyle(fur);
        g.fillTriangle(-35, -73, -15, -85, -25, -57);
        g.fillTriangle(-20, -80, 5, -85, -7, -53);
        g.fillTriangle(0, -85, 25, -80, 16, -52);
        g.fillTriangle(20, -80, 38, -65, 25, -58);

        // Eyes
        g.fillStyle(0x302820);
        g.fillCircle(-12, -43, 4.5);
        g.fillCircle(12, -43, 4.5);

        // Nostrils
        g.fillStyle(0x92714e);
        g.fillEllipse(-4, -29, 4.8, 3.6);
        g.fillEllipse(4, -29, 4.8, 3.6);

        // Smile
        g.lineStyle(3, 0x513b2c);
        g.beginPath();
        g.arc(0, -24, 20, 0.55, Math.PI - 0.55);
        g.strokePath();

        orangutan.add(g);

        return orangutan;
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

        // Return to Entrance Plaza
        if (this.player.y >= 555 && this.player.x >= 390 && this.player.x <= 510) {
            this.scene.start("EntranceScene", {from: "WildlifeScene"});
        }

        // Enter Reptile Zone
        if (this.player.y <= 55 && this.player.x >= 390 && this.player.x <= 510) {
            this.scene.start("ReptileScene", {from: "WildlifeScene"});
        }

        // Enter Birdhouse
        if (this.player.x >= 875 && this.player.y >= 245 && this.player.y <= 355) {
            this.scene.start("BirdScene", {from: "WildlifeScene"});
        }

        //Enter Marine Zone
        if (this.player.x <= 25 && this.player.y >= 245 && this.player.y <= 355) {
            this.scene.start("MarineScene", {from: "WildlifeScene"});
        }
    }


}


