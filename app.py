from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

WINNING_COMBINATIONS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]


def check_winner(board, player):
    for combo in WINNING_COMBINATIONS:
        if (
            board[combo[0]] == player and
            board[combo[1]] == player and
            board[combo[2]] == player
        ):
            return True
    return False


def is_draw(board):
    return "" not in board


def minimax(board, is_maximizing):

    if check_winner(board, "O"):
        return 1

    if check_winner(board, "X"):
        return -1

    if is_draw(board):
        return 0

    if is_maximizing:

        best_score = -1000

        for i in range(9):

            if board[i] == "":
                board[i] = "O"

                score = minimax(
                    board,
                    False
                )

                board[i] = ""

                best_score = max(
                    score,
                    best_score
                )

        return best_score

    else:

        best_score = 1000

        for i in range(9):

            if board[i] == "":
                board[i] = "X"

                score = minimax(
                    board,
                    True
                )

                board[i] = ""

                best_score = min(
                    score,
                    best_score
                )

        return best_score


def best_move(board):

    best_score = -1000
    move = -1

    for i in range(9):

        if board[i] == "":

            board[i] = "O"

            score = minimax(
                board,
                False
            )

            board[i] = ""

            if score > best_score:
                best_score = score
                move = i

    return move


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/computer_move", methods=["POST"])
def computer_move():

    data = request.json
    board = data["board"]

    move = best_move(board)

    return jsonify({
        "move": move
    })


import os

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)