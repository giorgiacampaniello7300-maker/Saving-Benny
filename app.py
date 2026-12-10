import json
from flask import Flask, send_from_directory, request

app = Flask(__name__)

@app.route('/')
def home():
    return send_from_directory("static", "index.html")

@app.route('/api/start')
def start_game():
    game_state = {
        "currentScene": 1,
        "lives": 3,
        "hasLeash": False,
        "hasFlashlight": False,
        "hasBenny": False,
        "hasBottle": False,
        "hasCan": False,
    }

    return game_state

@app.route('/api/save', methods=['POST'])
def save_game():
    game_state = request.get_json()

    with open("data/game_state.json", "w") as file:
        json.dump(game_state, file)

    return {"message": "Game saved successfully"}

@app.route('/api/continue')
def continue_game():
    with open("data/game_state.json", "r") as file:
        game_state = json.load(file)
        
    return game_state

if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)