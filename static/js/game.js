let animals = [];
const config = {
    type: Phaser.AUTO,
    width: 900,
    height: 600,
    backgroundColor: "#78c7a5",
    parent: "game-container",
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);

function preload(){
    this.load.image(
        "tiger",
        "/static/images/malayan-tiger.jpg"
    );

}

function create() {
    this.add.rectangle(450,300,900,600,0x8bcf91); //grass
    this.add.rectangle(450,300,180,600,0xd9c49a); //walking path
    this.add.ellipse(700,180,180,110,0x62b8d8); //pond
    const treePositions = [
        [100,100],
        [250,150],
        [120, 350],
        [800, 450],
        [750, 350],
        [300, 500]
    ];
    treePositions.forEach(([x, y]) => {
        this.add.rectangle(x, y + 15, 18, 35, 0x795438); // tree trunk
        this.add.circle(x, y , 35, 0x267a42); // tree leaves
    });

    //Malayan tiger Enclosure
    this.add.rectangle(180,280,220,170,0xb5a078); //enclosure ground
    this.add.rectangle(180,280,220,170).setStrokeStyle(5,0x795438); //enclosure border
    this.add.text(180,190,"Malayan Tiger",{
        fontSize: "20px",
        color: "ffffff",
        fontStyle: "bold"
    }).setOrigin(0.5);

    const tigerZone = this.add.rectangle(180,280,220,170,0xffffff,0);
    tigerZone.setInteractive({
        useHandCursor: true
    });

    //Tiger info card
    const tigerCard = this.add.container(450,450);
    const cardBackground = this.add.rectangle(0,0,420,190,0xffffff);
    cardBackground.setStrokeStyle(3,0x267a42);
    const tigerPhoto = this.add.image(-130,0,"malayan-tiger.jpg");
    tigerPhoto.setDisplaySize(110,140);
    const tigerInfo = this.add.text(-65,-65,"Malayan Tiger\nPanthera tigris jacksoni\n\nNative to Peninsular Malaysia.\nConservation status: Critically Endangered.",{
        font: "serif",
        fontSize: "50px",
        color: "#222222",
        wordWrap: { width: 240 },
        lineSpacing: 5
    });

    const closeButton = this.add.text(180,-80,"X",{
        fontSize: "20px",
        color: "#cc3333",
        fontStyle: "bold"
    }
    ).setInteractive({ useHandCursor: true });

    tigerCard.add([cardBackground, tigerPhoto, tigerInfo, closeButton]);
    tigerCard.setDepth(10);
    tigerCard.setVisible(false);

    //Open info card
    tigerZone.on("pointerdown", () => {
        tigerCard.setVisible(true);
    });
    
    //Close info card
    closeButton.on("pointerdown", () => {
        tigerCard.setVisible(false);
    });
    

    //Welcome message
    this.add.text(450,40,"Welcome to WildTrace Park!",{
        fontSize: "28px",
        color: "#ffffff",
        fontStyle: "bold",
    }).setOrigin(0.5);

    //create monkey character
    this.player = this.add.container(450,300); 

    //monkey ears
    const leftEar = this.add.circle(-17,-12,10,0x795438);
    const rightEar = this.add.circle(17,-12,10,0x795438); 
    
    const head = this.add.circle(0,0,20,0x795438); //monkey head
    const face = this.add.ellipse(0,5,23,17,0xf1c99b); //monkey face
    //Eyes
    const leftEye = this.add.circle(-6,-4,2,0x222222);
    const rightEye = this.add.circle(6,-4,2,0x222222);

    this.player.add([leftEar, rightEar, head, face, leftEye, rightEye]);

    //keyboard controls
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys("W,A,S,D");
    this.input.keyboard.addCapture([
    "UP", "DOWN", "LEFT", "RIGHT"
]);

    // Load animal data
    fetch("/api/animals")
        .then(response => response.json())
        .then(data => {
            animals = data;
            console.log("Animals loaded:", animals);
        })
        .catch(error => {
            console.error("Error loading animals:", error);
        });

}

function update(time, delta) {
    const speed = 220;
    let dx = 0;
    let dy = 0;
    //Arrow keys
    if (this.cursors.left.isDown || this.wasd.A.isDown) {
        dx = -1;
    }

    if (this.cursors.right.isDown || this.wasd.D.isDown) {
        dx = 1;
    }

    if (this.cursors.up.isDown || this.wasd.W.isDown) {
        dy = -1;
    }

    if (this.cursors.down.isDown || this.wasd.S.isDown) {
        dy = 1;
    }

    //Keep diagonal movement at same speed
    const length = Math.sqrt(dx * dx + dy * dy);

    if (length > 0) {
        dx /= length;
        dy /= length;
    }

    //Move the monkey
    this.player.x += dx * speed * delta / 1000;
    this.player.y += dy * speed * delta / 1000;

    //Move the monkey inside the game screen
    this.player.x = Phaser.Math.Clamp(this.player.x,20,880);
    this.player.y = Phaser.Math.Clamp(this.player.y,20,580);
}