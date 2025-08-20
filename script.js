// ==================== GLOBAL FIELDS ======================
let players = undefined;
let player_scores = undefined;
let player_tokens = undefined;
let current_player = 0;


// ===================== EVENT HANDLERS =====================

// handle player clicks on a cell
function iterateGameState(ev) {
    if (!Game.makeTurn(this)) return;
    Game.checkWinner();

    if (Game.winner != undefined) Game.showWinner();
    else if (Game.cells_left == 0) Game.showDraw();
    else current_player ^= 1;
}


// ===================== GAME OBJECT =========================
const Game = {
    scrn: document.querySelector("#game"),

    setBoard() {
        this.cells_left = 9;
        this.winner = undefined;
        this.grid = new Array(9);
        
        for (var i = 0; i < 9; i++) {
            this.grid[i] = -1;
        }
        
        document.querySelectorAll(".cell").forEach((cell) => {
            cell.style.backgroundImage = "none";
            cell.addEventListener("click", iterateGameState);
        });
        document.querySelector("#game").style.display = "grid";
    },


    makeTurn(cell) {
        const index = Number(cell.getAttribute("data-index"));
        if (this.grid[index] != -1) return false;

        this.grid[index] = current_player;
        cell.style.backgroundImage = player_tokens[current_player];
        this.cells_left -= 1;

        return true;
    },


    checkWinner() {
        const combinations = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        for (combination of combinations) {
            if (combination.every((idx) => this.grid[idx] == current_player)) {
                this.winner = current_player;
                return;
            }
        }
        
        this.winner = undefined;
    },


    showWinner() {
        this.detachBoard();
        document.querySelector("#lastGameStatus").textContent = `Winner: ${players[this.winner]}`;
        player_scores[this.winner] += 1;
        endScreen.setUp();
    },


    showDraw() {
        this.detachBoard();
        document.querySelector("#lastGameStatus").textContent = "draw";
        endScreen.setUp();
    },


    detachBoard() {
        document.querySelectorAll(".cell").forEach( cell => {
            cell.removeEventListener("click", iterateGameState);
        });
        this.scrn.style.display = "none";
        console.log("success");
    }
}


const endScreen = {
    scrn : document.querySelector("#endscreen"),

    setUp() {
        this.scrn.style.display = "flex";

        document.querySelector("#next-round").addEventListener(
            "click", () => {
                this.scrn.style.display = "none";
                current_player ^= ((Game.cells_left + 1)%2);
                Game.setBoard();
        });

        document.querySelector("#main-menu").addEventListener(
            "click", () => {
                this.scrn.style.display = "none";
                menu.setUp();
            }
        );

        document.querySelector("#playerName1").textContent = players[0];
        document.querySelector("#playerScore1").textContent = player_scores[0];

        document.querySelector("#playerName2").textContent = players[1];
        document.querySelector("#playerScore2").textContent = player_scores[1];
    }
}


const menu = {
    scrn : document.querySelector("#start"),
    
    setUp() {
        this.scrn.style.display = "flex";

        players = ["player 1", "player 2"];
        player_scores = [0, 0];
        player_tokens = ["url('Circle.svg')", "url('Cross.svg')"];
        current_player = 0;

        document.querySelector("#start-game").addEventListener(
            "click", (ev) => {
                let p1 = document.querySelector("#player1-name").value.trim();
                let p2 = document.querySelector("#player2-name").value.trim();

                if (p1) players[0] = p1;
                if (p2) players[1] = p2;

                this.scrn.style.display = "none";
                Game.setBoard();
            }
        );
    }
}

menu.setUp();