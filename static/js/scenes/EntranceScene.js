class EntranceScene extends Phaser.Scene{
    constructor(){
        super("EntranceScene");
    }

    

    create(){
        sessionStorage.setItem("currentScene", "EntranceScene");
        //Grass
        this.cameras.main.setBackgroundColor('#a6cb8b');
        //walking path
        this.add.rectangle(450,300,120,600,0xe9d7b3);
        this.add.rectangle(450,300,900,110,0xe9d7b3);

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

        // Park Guide
        this.createGuide(570, 400);  
        
        // Wordle stall
        this.createStall(180, 150, "WORDLE", 0xe8aa68);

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


        // Human visitor (temporary character)
        this.player = this.add.container(450, 350);

        const body = this.add.rectangle(0, 0, 26, 36, 0x3273c8);
        const head = this.add.circle(0, -27, 13, 0xf2c49b);
        const legs = this.add.rectangle(0, 25, 20, 18, 0x30394a);

        this.player.add([legs, body, head]);

        // Keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = this.input.keyboard.addKeys("W,A,S,D");

    }

    createTree(x, y) {
        // Shadow
        this.add.ellipse(x + 5, y + 15, 50, 30, 0x749d61);

        // Tree trunk
        this.add.rectangle(x, y + 10, 12, 30, 0x916746);

        // Leaves
        this.add.circle(x, y - 8, 28, 0x508b53);
        this.add.circle(x - 10, y - 18, 18, 0x69a465);
    }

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

        guide.setSize(70, 150);
        guide.setInteractive({ useHandCursor: true });

        guide.on("pointerdown", () => {
            document.getElementById("guide-popup").showModal();
        });
    }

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

        // Clickable area
        const stallArea = this.add.zone(x, y, 170, 150);

        stallArea.setInteractive({ useHandCursor: true });

        stallArea.on("pointerdown", () => {
            if (name === "WORDLE") {
                window.location.href = "/wordle";
            }
        });
    }


    update(time, delta) {
        if (document.querySelector("dialog[open]")) return;
        const speed = 200;
        const distance = speed * (delta / 1000);

        if (this.cursors.left.isDown || this.keys.A.isDown) {
            this.player.x -= distance;
        }

        if (this.cursors.right.isDown || this.keys.D.isDown) {
            this.player.x += distance;
        }

        if (this.cursors.up.isDown || this.keys.W.isDown) {
            this.player.y -= distance;
        }

        if (this.cursors.down.isDown || this.keys.S.isDown) {
            this.player.y += distance;
        }

        // Keep the player inside the game screen
        this.player.x = Phaser.Math.Clamp(this.player.x, 20, 880);
        this.player.y = Phaser.Math.Clamp(this.player.y, 50, 560);

        // Enter Wildlife Park
        if (this.player.y <= 55 && this.player.x >= 390 && this.player.x <= 510) {
            this.scene.start("WildlifeScene");
        }

        // Enter Greenhouse
        if (this.player.x >= 875 && this.player.y >= 245 && this.player.y <= 355) {
            this.scene.start("GreenhouseScene");
        }

        // Enter Food Gallery
        if (this.player.x <= 25 && this.player.y >= 245 && this.player.y <= 355) {
            this.scene.start("FoodScene");
        }
    }

}