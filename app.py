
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




@app.route("/park")
def park():
    return render_template("park.html")

@app.route("/riverEscape")
def riverEscape():
    return render_template("riverEscape.html")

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

