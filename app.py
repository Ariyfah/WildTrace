import base64
import json
import urllib.request
import urllib.error
import os
from flask import Flask, render_template, request, redirect, jsonify, url_for
import mysql.connector
from dotenv import load_dotenv

load_dotenv(override=True)

app = Flask(__name__)


def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password=os.getenv("DB_PASSWORD"),
        database="wildtrace"
    )
    
def get_recipe_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password=os.getenv("DB_PASSWORD"),
        database="RecipeBox"
    )


@app.route("/")
def home():
    return render_template("index.html")



@app.route("/search")
def search_animals():
    search = request.args.get("search", "").strip()

    if not search:
        return redirect("/")

    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM animals WHERE country LIKE %s",
            (f"%{search}%",)
        )
        animals = cursor.fetchall()

    finally:
        cursor.close()
        db.close()

    return render_template(
        "search.html",
        animals=animals,
        search=search
    )

@app.route("/ai")
def ai_page():
    return render_template("ai.html")

@app.route("/park")
def park():
    return render_template("park.html")

@app.route("/wordle")
def wordle():
    return render_template("wordle.html")

@app.route("/api/animals")
def get_animals():
    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM animals")
        animals = cursor.fetchall()

        for animal in animals:
            if animal["image"]:
                animal["image"] = url_for("static", filename=f"images/{animal['image']}")
        return jsonify(animals)

    finally:
        cursor.close()
        db.close()

@app.route("/identify", methods=["POST"])
def identify_animal():
    if "animal_image" not in request.files:
        return {"error": "Please upload an image."}, 400

    image = request.files["animal_image"]

    if not image.filename:
        return {"error": "Please select an image."}, 400

    allowed_extensions = {"jpg", "jpeg", "png", "webp"}

    extension = image.filename.rsplit(".", 1)[-1].lower()

    if extension not in allowed_extensions:
        return {"error": "Please upload JPG, JPEG, PNG or WEBP images."}, 400

    image_data = image.read(8 * 1024 * 1024 + 1)

    if not image_data:
        return {"error": "The uploaded image is empty."}, 400

    if len(image_data) > 8 * 1024 * 1024:
        return {"error": "Image must be smaller than 8 MB."}, 400

    encoded_image = base64.b64encode(image_data).decode("utf-8")

    prompt = """
    You are WildTrace AI, a wildlife identification assistant.

    Identify the animal shown in this image.

    Give 3 possible animals that could be in the image, and for each animal, provide:
    1. Likely common name.
    2. Scientific name, if known.
    3. Short description and the reason for identification.
    using points 1, 2, and 3. If you are unsure, clearly say so.
    

    Keep your answer short and easy to understand.
    Do not invent information.
    """

    payload = {
        "model": "llava",
        "prompt": prompt,
        "images": [encoded_image],
        "stream": False
    }

    try:
        data = json.dumps(payload).encode("utf-8")

        req = urllib.request.Request(
            "http://localhost:11434/api/generate",
            data=data,
            headers={"Content-Type": "application/json"}
        )

        with urllib.request.urlopen(req, timeout=180) as response:
            result = json.loads(response.read().decode("utf-8"))

        return {"result": result.get("response", "No result returned.")}

    except urllib.error.URLError:
        return {
            "error": "Cannot connect to Ollama. Please make sure Ollama is running."
        }, 503

    except Exception:
        return {
            "error": "Something went wrong while identifying the image."
        }, 500


@app.route("/api/recipes")
def get_recipes():
    conn = get_recipe_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT Recipes.*, Categories.category_name
        FROM Recipes
        JOIN Categories
        ON Recipes.category_id = Categories.category_id
    """)

    recipes = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(recipes)

@app.route("/api/recipes/<int:recipe_id>/ingredients")
def get_recipe_ingredients(recipe_id):
    conn = get_recipe_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT Ingredients.ingredient_name,
               Recipe_Ingredients.quantity,
               Recipe_Ingredients.unit
        FROM Recipe_Ingredients
        JOIN Ingredients
        ON Recipe_Ingredients.ingredient_id = Ingredients.ingredient_id
        WHERE Recipe_Ingredients.recipe_id = %s
    """, (recipe_id,))

    ingredients = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(ingredients)

@app.route("/api/plants")
def get_plants():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM plants")
    plants = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(plants)
  
if __name__ == "__main__":
    app.run(debug=True)

