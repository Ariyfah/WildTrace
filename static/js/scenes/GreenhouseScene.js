class GreenhouseScene extends Phaser.Scene{
    constructor(){
        super("GreenhouseScene");
    }


 create(){
        document.getElementById("location-name").textContent = "Flora Greenhouse";

        //Grass background
        this.cameras.main.setBackgroundColor("#a6cb8b");

        //Walking path
        this.add.rectangle(450,300,120,600,0xe9d7b3);
        this.add.rectangle(450,300,900,110,0xe9d7b3);

        // Return to Entrance Plaza
        this.add.rectangle(100, 300, 190, 40, 0x416b49);

        this.add.text(100, 300, "← ENTRANCE PLAZA", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);
        
        // Human visitor 
        this.player = this.add.container(100, 300);

        const body = this.add.rectangle(0, 0, 26, 36, 0x3273c8);
        const head = this.add.circle(0, -27, 13, 0xf2c49b);
        const legs = this.add.rectangle(0, 25, 20, 18, 0x30394a);

        this.player.add([legs, body, head]);

        // Keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = this.input.keyboard.addKeys("W,A,S,D");

    }

    update(time, delta) {
        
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

        // Return to Entrance Plaza
        if (this.player.x <= 25 && this.player.y >= 245 && this.player.y <= 355) {
            this.scene.start("EntranceScene");
        }
    }



}


