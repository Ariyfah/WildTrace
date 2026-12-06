[English](README.md) | [한국어](README.ko.md)

# WildTrace - Malaysian Wildlife Park

## 1. Project Overview
WildTrace is an interactive educational web game that allows users to explore a virtual Malaysian Wildlife park. Players can discover endangered and protected animals in Malaysia, plants, and Malaysian food while exploring different areas and playing mini-games.
This project combines a 2D game environment with database-driven educational content to make learning more interactive and enjoyable.

## 2. Project Motivation
The purpose of this project is to raise awareness of endangered animals and introduce Malaysian biodiversity and food culture through an interactive learning experience.
Instead of simply reading information from a website, users can explore a virtual park, interact with the animals and plants, and discover information at their own pace.

## 3. Main Features
- Interactive 2D Wildlife park with seven connected areas.
- Exploration using Arrow keys or WASD, or on-screen directional buttons.
- Fullscreen mode with keyboard and button controls.
- Toggleable on-screen movement controls.
- Information about 10 Malaysian animal species.
- Information about 8 plant species.
- Malaysian Food Gallery with 25 traditional recipes.
- Animated animals and plants.
- Interactive Park Guide.
- Park Map with a current location indicator.
- Button ⛶ for fullscreen.
- Button 🎮 for controller buttons on screen.
- Wordle and RiverEscape mini-games.
- Database-driven educational content using MySQL.

## 4. Technologies Used
| Technology | Purpose |
|---|---|
| HTML & CSS | Web interface and styling |
| JavaScript | Game logic and user interaction |
| Phaser 3 | 2D game environment, animations, and scene navigation |
| Python & Flask | Backend development and API implementation |
| MySQL | Animal, plant, and recipe data storage |
| Git & GitHub | Version control and source code management |

## 5. Installation & Setup

### Prerequisites
- Python 3
- MySQL Server
- MySQL Workbench
- Internet connection (for Phaser 3)
- Git

### Installation Steps

1. Clone the repository:
```bash
git clone https://github.com/Ariyfah/WildTrace.git
cd WildTrace
```

2. Create and activate a virtual environment (Windows):
```bash
python -m venv venv
.\venv\Scripts\Activate.ps1
```

3. Install the required dependencies:
```bash
pip install -r requirements.txt
```

4. Import the following SQL files using MySQL Workbench:
- `database/wildtrace.sql`
- `database/recipebox.sql`

5. Create a copy of `.env.example` named `.env`.
Replace the placeholder with your MySQL root password.

6. Run the Flask application:
```bash
python app.py
```

7. Open the following URL in your browser:
http://127.0.0.1:5000

## 6. How to Play

- Click the Start Now button to enter the wildlife park.
- Use the Arrow keys, WASD, or on-screen directional buttons to move.
- Follow the paths and signboards to explore different areas.
- Move near an interactive object and press E or click the interaction hint.
- Interact with animals, plants, and food stalls to discover information.
- Use the Help button or visit the Park Guide for instructions.
- Use the Map button to check your current location.
- Press F or click the fullscreen button to toggle fullscreen mode.
- Click the controller button to show or hide the directional buttons.
- Visit the mini-game stalls to play Wordle and River Escape.

## 7. Screenshots

### Game Overview

| Home Screen | Entrance Plaza |
|---|---|
| ![Home Screen](screenshots/homescreen.png) | ![Entrance Plaza](screenshots/entrance.png) |

### Wildlife Park

| Forest Zone | Birdhouse |
|---|---|
| ![Forest Zone](screenshots/forestZone.png) | ![Birdhouse](screenshots/birdhouse.png) |

| Reptile Zone | Marine Zone |
|---|---|
| ![Reptile Zone](screenshots/reptileZone.png) | ![Marine Zone](screenshots/marineZone.png) |

### Malaysian Flora and Food

| Flora Greenhouse | Food Gallery |
|---|---|
| ![Greenhouse](screenshots/greenhouse.png) | ![Food Gallery](screenshots/foodgallery.png) |

### Educational Information

| Animal Information | Plant Information |
|---|---|
| ![Animal Information](screenshots/animalPopupInfo.png) | ![Plant Information](screenshots/plantPopupInfo.png) |

| Recipe Selection | Recipe Details |
|---|---|
| ![Recipe Selection](screenshots/foodInfo.png) | ![Recipe Details](screenshots/recipeInfo.png) |

### Navigation and Assistance

| Park Map | Park Guide |
|---|---|
| ![Park Map](screenshots/parkMap.png) | ![Park Guide](screenshots/parkGuide.png) |

### Mini-Games

| Wordle | River Escape |
|---|---|
| ![Wordle](screenshots/wordle.png) | ![River Escape](screenshots/riverEscape.png) |

## 8. Future Improvements

- Add more Malaysian animal and plant species.
- Improve character designs and animations.
- Add more educational mini-games.
- Improve mobile compatibility.
- Deploy the application online.

## 9. Credits and Acknowledgements

- Phaser 3: https://phaser.io/
- Flask: https://flask.palletsprojects.com/
- MySQL: https://www.mysql.com/
- W3Schools: https://www.w3schools.com/
- Wordle valid word list: [dwyl/english-words](https://github.com/dwyl/english-words)
    - Filtered to include only five-letter English words.
- Wordle answer list: AI-generated words related to nature,
  wildlife, and exploration.

## 10. License

This project is licensed under the MIT License.
See the [LICENSE](LICENSE) file for details.