class FoodScene extends Phaser.Scene {
    constructor() {
        super("FoodScene");
    }

    create(data = {}) {
        sessionStorage.setItem("currentScene", "FoodScene");

        document.getElementById("location-name").textContent = "Malaysian Food Gallery";

        // Grass background
        this.cameras.main.setBackgroundColor("#a6cb8b");

        // T-junction walking path
        this.add.rectangle(450, 150, 120, 300, 0xe9d7b3);
        this.add.rectangle(450, 300, 900, 110, 0xe9d7b3);

        // To Marine Zone
        this.add.rectangle(450, 25, 190, 40, 0x416b49);

        this.add.text(450, 25, "MARINE ZONE ↑", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        // To Entrance Plaza
        this.add.rectangle(790, 300, 210, 40, 0x416b49);

        this.add.text(790, 300, "ENTRANCE PLAZA →", {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        this.stallBounds = [];
        this.interactables = [];
        this.interactionPending = false;

        // Food stalls
        this.createFoodStall(195, 140, "Snacks", 0x658b65);
        this.createFoodStall(695, 140, "Desserts", 0xb77e91);
        this.createFoodStall(175, 460, "Rice Dishes", 0xb96548);
        this.createFoodStall(450, 460, "Noodle Dishes", 0xce9b48);
        this.createFoodStall(725, 460, "Main Dishes", 0x9a7658);

        // Player spawn position
        let spawnX = 850;
        let spawnY = 300;

        if (data.from === "MarineScene") {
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

    createFoodStall(x, y, name, color) {
        // Stall collision area
        this.stallBounds.push(
            new Phaser.Geom.Rectangle(
                x - 95,
                y - 75,
                190,
                145
            )
        );

        // Shadow
        this.add.rectangle(x + 5, y + 8, 170, 140, 0x000000, 0.15);

        // Wooden stall body
        this.add.rectangle(x, y, 170, 140, 0xe9cfaa)
            .setStrokeStyle(3, 0x916746);

        // Stall window
        this.add.rectangle(x, y - 5, 140, 65, 0x755b43);

        // Roof
        this.add.rectangle(x, y - 55, 190, 40, color);

        // Roof stripes
        for (let i = 0; i < 5; i++) {
            this.add.rectangle(
                x - 76 + i * 38,
                y - 55,
                19, 40,
                0xffffff, 0.25
            );
        }

        // Wooden counter
        this.add.rectangle(x, y + 30, 180, 15, 0xac8965);

        // Display food on the counter
        this.createFoodDisplay(x, y + 15, name);

        // Stall name board
        this.add.rectangle(x, y + 55, 170, 30, color);

        this.add.text(x, y + 55, name, {
            fontSize: "16px",
            fontStyle: "bold",
            color: "#ffffff"
        }).setOrigin(0.5);

        // Interactive food stall
        this.interactables.push({
            x: x,
            y: y,
            name: name,
            action: () => this.showRecipes(name)
        });
    }

    createFoodDisplay(x, y, name) {
        const g = this.add.graphics();

        // Three plates
        for (let i = 0; i < 3; i++) {

            const px = x - 45 + i * 45;

            // Plate shadow
            g.fillStyle(0x000000, 0.15);
            g.fillEllipse(px, y + 4, 38, 18);

            // Plate
            g.fillStyle(0xf5f1e8);
            g.fillEllipse(px, y, 38, 22);

            if (name === "Snacks") {

                // Keropok lekor
                g.fillStyle(0xa87542);
                g.fillRoundedRect(px - 13, y - 7, 26, 5, 2);
                g.fillRoundedRect(px - 11, y, 24, 5, 2);

                // Cekodok
                g.fillStyle(0xc78b43);
                g.fillCircle(px - 7, y + 4, 5);
                g.fillCircle(px + 5, y + 3, 5);

            } else if (name === "Desserts") {

                // Colourful Malaysian kuih
                g.fillStyle(0x78a94e);
                g.fillRoundedRect(px - 12, y - 6, 10, 12, 2);

                g.fillStyle(0xe8a3ae);
                g.fillRoundedRect(px + 1, y - 6, 10, 12, 2);

                g.fillStyle(0xf4d477);
                g.fillCircle(px, y + 4, 5);

            } else if (name === "Rice Dishes") {

                // Rice
                g.fillStyle(0xfff5dc);
                g.fillEllipse(px - 5, y, 20, 15);

                // Sambal
                g.fillStyle(0xb64b35);
                g.fillEllipse(px + 9, y + 3, 10, 7);

                // Egg
                g.fillStyle(0xffffff);
                g.fillEllipse(px + 7, y - 5, 12, 8);

                g.fillStyle(0xf1bd45);
                g.fillCircle(px + 7, y - 5, 3);

            } else if (name === "Noodle Dishes") {

                // Noodles
                g.lineStyle(2, 0xd9ad58);

                for (let j = 0; j < 5; j++) {
                    g.strokeEllipse(px, y, 25 - j * 3, 14 - j * 2);
                }

                // Vegetables
                g.fillStyle(0x659b48);
                g.fillCircle(px - 8, y - 3, 3);
                g.fillCircle(px + 7, y + 3, 3);

            } else if (name === "Main Dishes") {

                // Chicken or fish
                g.fillStyle(0xa65c36);
                g.fillEllipse(px, y, 25, 13);

                // Sauce
                g.fillStyle(0xc66c40);
                g.fillEllipse(px - 3, y - 2, 15, 7);

                // Vegetables
                g.fillStyle(0x67954b);
                g.fillCircle(px + 12, y + 3, 4);
            }
        }
    }

// ===================================================================
// FOOD RECIPES
// ===================================================================

    async showRecipes(category) {
        try {
            const response = await fetch("/api/recipes");
            const recipes = await response.json();

            const filteredRecipes = recipes.filter(
                recipe => recipe.category_name === category
            );

            document.getElementById("food-category").textContent = category;
            document.getElementById("food-category").hidden = false;
            document.getElementById("recipe-list").style.display = "grid";
            document.getElementById("recipe-details").hidden = true;

            const recipeList = document.getElementById("recipe-list");
            recipeList.innerHTML = "";

            filteredRecipes.forEach(recipe => {
                const button = document.createElement("button");
                button.className = "recipe-card";

                const name = document.createElement("h3");
                name.textContent = recipe.recipe_name;

                const time = document.createElement("p");
                time.textContent = recipe.cooking_time + " minutes";

                button.append(name, time);
                recipeList.appendChild(button);

                button.addEventListener("click", () => {
                    this.showRecipeDetails(recipe);
                });
            });

            document.getElementById("food-popup").showModal();

        } catch (error) {
            console.error("Error loading recipes:", error);
        }
    }

    async showRecipeDetails(recipe) {
        document.getElementById("food-category").hidden = true;
        document.getElementById("recipe-list").style.display = "none";
        document.getElementById("recipe-details").hidden = false;

        // Recipe information
        document.getElementById("recipe-name").textContent =
            recipe.recipe_name;

        document.getElementById("recipe-description").textContent =
            recipe.description;

        document.getElementById("recipe-time").textContent =
            recipe.cooking_time + " minutes";

        document.getElementById("recipe-difficulty").textContent =
            recipe.difficulty;

        document.getElementById("recipe-servings").textContent =
            recipe.servings;

        document.getElementById("recipe-instructions").textContent =
            recipe.instructions;

        // Back button
        document.getElementById("back-to-recipes").onclick = () => {
            document.getElementById("recipe-details").hidden = true;
            document.getElementById("food-category").hidden = false;
            document.getElementById("recipe-list").style.display = "grid";
            document.getElementById("food-popup").scrollTop = 0;
        };

        document.getElementById("food-popup").scrollTop = 0;

        // Load ingredients from database
        const ingredientList = document.getElementById("recipe-ingredients");
        ingredientList.textContent = "Loading ingredients...";

        try {
            const response = await fetch(
                `/api/recipes/${recipe.recipe_id}/ingredients`
            );

            if (!response.ok) {
                throw new Error("Unable to load ingredients");
            }

            const ingredients = await response.json();

            ingredientList.innerHTML = "";

            ingredients.forEach(ingredient => {
                const item = document.createElement("li");

                item.textContent =
                    `${ingredient.quantity ?? ""} ${ingredient.unit ?? ""} ${ingredient.ingredient_name}`.trim();

                ingredientList.appendChild(item);
            });

        } catch (error) {
            ingredientList.textContent = "Unable to load ingredients.";
            console.error(error);
        }
    }

// ===================================================================
// STALL COLLISION
// ===================================================================

    isBlocked(x, y) {
        const playerBounds = new Phaser.Geom.Rectangle(
            x - 13,
            y - 40,
            26,
            74
        );

        return this.stallBounds.some(stall =>
            Phaser.Geom.Intersects.RectangleToRectangle(
                playerBounds,
                stall
            )
        );
    }

// ===================================================================
// STALL INTERACTION
// ===================================================================

    // Find the nearest interactive food stall
    getNearestInteractable() {
        let nearest = null;
        let nearestDistance = 65;

        for (const object of this.interactables) {

            const dx = Math.max(
                0, Math.abs(this.player.x - object.x) - 95
            );

            const dy = Math.max(
                0, Math.abs(this.player.y - object.y) - 72.5
            );

            const distance = Math.hypot(dx, dy);

            if (distance < nearestDistance) {
                nearest = object;
                nearestDistance = distance;
            }
        }

        return nearest;
    }

    // Interact with the nearest food stall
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
// ===================================================================

    update(time, delta) {
        if (this.interactionPending || document.querySelector("dialog[open]")) {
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

        // Check stall collision
        if (!this.isBlocked(nextX, this.player.y)) {
            this.player.x = nextX;
        }

        if (!this.isBlocked(this.player.x, nextY)) {
            this.player.y = nextY;
        }

        // Keep player inside the game screen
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
        if (this.player.x >= 875 &&
            this.player.y >= 245 &&
            this.player.y <= 355) {

            this.scene.start("EntranceScene", {from: "FoodScene"});
        }

        // Enter Marine Zone
        if (this.player.y <= 55 &&
            this.player.x >= 390 &&
            this.player.x <= 510) {

            this.scene.start("MarineScene", {from: "FoodScene"});
        }
    }
}