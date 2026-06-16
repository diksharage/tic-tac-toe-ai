const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let gameMode = "player";

let xScore = 0;
let oScore = 0;
let drawScore = 0;

const winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener(
        "click",
        handleCellClick
    );
});

function setMode(mode) {

    gameMode = mode;
    restartGame();

    if (mode === "player") {
        statusText.textContent =
            "2 Players Mode - Player X Turn";
    } else {
        statusText.textContent =
            "Computer Mode - Your Turn (X)";
    }
}

function handleCellClick() {

    const index =
        this.getAttribute("data-index");

    if (
        board[index] !== "" ||
        !gameActive
    ) {
        return;
    }

    makeMove(
        this,
        index,
        currentPlayer
    );

    checkWinner();

    if (!gameActive) return;

    currentPlayer =
        currentPlayer === "X"
        ? "O"
        : "X";

    statusText.textContent =
        `Player ${currentPlayer}'s Turn`;

    if (
        gameMode === "computer" &&
        currentPlayer === "O" &&
        gameActive
    ) {
        setTimeout(
            computerMove,
            500
        );
    }
}

function makeMove(
    cell,
    index,
    player
) {

    board[index] = player;
    cell.textContent = player;

    if (player === "X") {
        cell.classList.add("x");
    } else {
        cell.classList.add("o");
    }
}

async function computerMove() {

    const response =
        await fetch(
            "/computer_move",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify({
                    board: board
                })
            }
        );

    const data =
        await response.json();

    const move = data.move;

    if (
        move !== -1 &&
        gameActive
    ) {

        const cell =
            document.querySelector(
                `[data-index='${move}']`
            );

        makeMove(
            cell,
            move,
            "O"
        );

        checkWinner();

        if (gameActive) {

            currentPlayer = "X";

            statusText.textContent =
                "Your Turn (X)";
        }
    }
}

function checkWinner() {

    for (
        let condition
        of winningConditions
    ) {

        const [a, b, c] =
            condition;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            cells[a].classList.add(
                "winning-cell"
            );

            cells[b].classList.add(
                "winning-cell"
            );

            cells[c].classList.add(
                "winning-cell"
            );

            if (
                currentPlayer === "X"
            ) {

                xScore++;

                document
                .getElementById(
                    "xScore"
                ).textContent =
                xScore;

            } else {

                oScore++;

                document
                .getElementById(
                    "oScore"
                ).textContent =
                oScore;
            }

            statusText.textContent =
                `🎉 Player ${currentPlayer} Wins!`;

            gameActive = false;
            return;
        }
    }

    if (!board.includes("")) {

        drawScore++;

        document
        .getElementById(
            "drawScore"
        ).textContent =
        drawScore;

        statusText.textContent =
            "🤝 Match Draw!";

        gameActive = false;
    }
}

function restartGame() {

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove(
            "x",
            "o",
            "winning-cell"
        );
    });

    statusText.textContent =
        gameMode === "computer"
        ? "Your Turn (X)"
        : "Player X's Turn";
}