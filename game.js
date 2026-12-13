
function createBoard(num) {
    const board = [
        Array(10).fill("0"),
        ...Array.from({ length: num }, () => Array(10).fill("_")),
        Array(10).fill("0")
    ];

    const tiles = {
        1: "R", 2: "S", 3: "G", 4: "O",
        5: "B", 6: "P", 7: "Y"
    };

    const rand = (min, max) =>
        Math.floor(Math.random() * (max - min + 1)) + min;

    function get(y, x) {
        if (y < 0) y += board.length;
        if (x < 0) x += 10;
        return board[y]?.[x];
    }

    function set(y, x, value) {
        if (y < 0) y += board.length;
        if (x < 0) x += 10;

        if (board[y] && x >= 0 && x < 10) {
            board[y][x] = value;
        }
    }

    let currentX = rand(0, 9);
    let currentY = 1;
    let lastX = currentX;
    let lastY = num + 1;

    let simScent = "lemon";
    let slide = false;
    let lasterX, lasterY;

    while (currentY !== num + 1) {
        let tile;

        if (!slide) {
            tile = tiles[rand(2, 6)];
            board[currentY][currentX] = tile;
        } else {
            slide = false;
            tile = tiles[rand(1, 6)];
            board[currentY][currentX] = tile;

            if (tile === "R") {
                currentY = lastY;
                currentX = lastX;
                lastY = lasterY;
                lastX = lasterX;
            }
        }

        if (simScent === "orange" && tile === "B") {
            continue;
        } else if (tile === "O") {
            simScent = "orange";
        } else if (tile === "P") {
            simScent = "lemon";
        }

        if (board[currentY][currentX] === "P") {
            slide = true;
            lasterX = lastX;
            lasterY = lastY;

            if (lastX === currentX - 1 && currentX !== 9) {
                lastX = currentX;
                lastY = currentY;
                currentX++;
                continue;
            } else if (lastX === currentX + 1 && currentX !== 0) {
                lastX = currentX;
                lastY = currentY;
                currentX--;
                continue;
            } else if (lastY === currentY - 1) {
                lastX = currentX;
                lastY = currentY;
                currentY++;
                continue;
            }
        }

        while (true) {
            const move = rand(1, 7);

            if (move <= 2 && currentX !== 0 && currentX - 1 !== lastX) {
                lastX = currentX;
                lastY = currentY;
                currentX--;
                break;
            } else if (move <= 2) {
                continue;
            } else if (move <= 4 && currentX !== 9 && currentX + 1 !== lastX) {
                lastX = currentX;
                lastY = currentY;
                currentX++;
                break;
            } else if (move <= 4) {
                continue;
            } else {
                lastX = currentX;
                lastY = currentY;
                currentY++;
                break;
            }
        }
    }

    const answer = board.map(row => [...row]);

    let check = false;

    while (!check) {
        check = true;

        for (let y = 0; y < board.length; y++) {
            for (let x = 0; x < 10; x++) {
                if (board[y][x] !== "B") continue;

                const neighbors = x === 9
                    ? [[y, x - 1], [y + 1, x], [y - 1, x]]
                    : x === 0
                    ? [[y, x + 1], [y + 1, x], [y - 1, x]]
                    : [[y, x - 1], [y, x + 1], [y + 1, x], [y - 1, x]];

                for (const [ny, nx] of neighbors) {
                    if (get(ny, nx) === "_") {
                        check = false;
                        set(ny, nx, tiles[rand(1, 6)]);
                    }
                }
            }
        }
    }

    for (let y = 0; y < board.length; y++) {
        for (let x = 0; x < 10; x++) {
            if (board[y][x] !== "_") continue;

            let newColor = tiles[rand(1, 7)];

            if (newColor === "B") {
                if (
                    get(y, x - 1) === "b" || get(y, x - 1) === "Y" ||
                    get(y, x + 1) === "b" || get(y, x + 1) === "Y" ||
                    get(y + 1, x) === "b" || get(y + 1, x) === "Y" ||
                    get(y - 1, x) === "b" || get(y - 1, x) === "Y"
                ) {
                    newColor = "b";
                }
            } else if (newColor === "Y") {
                if (get(y, x - 1) === "B") set(y, x - 1, "b");
                if (get(y, x + 1) === "B") set(y, x + 1, "b");

                if (get(y + 1, x) === "B") {
                    set(y + 1, x, "b");
                } else if (get(y - 1, x) === "B") {
                    set(y - 1, x, "b");
                }
            }

            board[y][x] = newColor;
        }
    }

    check = true;

    while (check) {
        check = false;

        for (let y = 0; y < board.length; y++) {
            for (let x = 0; x < 10; x++) {
                if (board[y][x] !== "B") continue;

                if (get(y, x - 1) === "b") {
                    board[y][x] = "b";
                    check = true;
                }

                if (get(y, x + 1) === "b") {
                    board[y][x] = "b";
                    check = true;
                }

                if (get(y + 1, x) === "b") {
                    board[y][x] = "b";
                    check = true;
                } else if (get(y - 1, x) === "b") {
                    board[y][x] = "b";
                    check = true;
                }
            }
        }
    }

    return { board, answer };
}


// ------------------------------------
// GAME ELEMENTS
// ------------------------------------

const boardElement = document.getElementById("board");
const boardViewport = document.querySelector(".board-viewport");
const startButton = document.getElementById("start-button");
const boardSizeInput = document.getElementById("board-size");
const movesElement = document.getElementById("moves");
const deathsElement = document.getElementById("deaths");
const messageElement = document.getElementById("game-message");

const winOverlay = document.getElementById("win-overlay");
const playAgainButton = document.getElementById("play-again-button");

const deathOverlay = document.getElementById("death-overlay");
const deathCard = document.getElementById("death-card");
const deathRetryButton = document.getElementById("death-retry-button");

const minigameOverlay = document.getElementById("minigame-overlay");
const minigameCanvas = document.getElementById("minigame-canvas");
const minigameContext = minigameCanvas.getContext("2d");
const minigameTimer = document.getElementById("minigame-timer");
const minigameLeftButton = document.getElementById("minigame-left");
const minigameRightButton = document.getElementById("minigame-right");


// ------------------------------------
// GAME VARIABLES
// ------------------------------------

let board = [];
let answer = [];

let playerX = 0;
let playerY = 0;

let moves = 0;
let deaths = 0;
let scent = "lemon";

let gameStarted = false;
let sliding = false;
let gameFinished = false;

let lastDeathMessage = -1;


// ------------------------------------
// DEATH MESSAGES
// ------------------------------------

const deathMessages = [
    "Sometimes the colors win.",
    "Well, that wasn't supposed to happen.",
    "Have you tried not doing that?",
    "A bold strategy. Unfortunate result.",
    "The floor was not your friend.",
    "One small step for you. One fatal mistake.",
    "Colorful choices. Terrible consequences.",
    "Perhaps try a different approach.",
    "That seemed safer in your head.",
    "The path less traveled was less traveled for a reason.",
    "Oops.",
    "Not quite.",
    "The colors have spoken.",
    "A learning experience, at least.",
    "You were doing so well.",
    "That's one way to find out.",
    "Curiosity has its consequences.",
    "The board remains undefeated.",
    "Well, now you know.",
    "That tile looks friendlier than it is.",
    "A minor inconvenience. A major setback.",
    "The journey continues. Eventually.",
    "Maybe don't do that again.",
    "The floor claims another victim.",
    "You can't win them all.",
    "An interesting experiment.",
    "That was definitely a move.",
    "The colors are feeling particularly hostile today.",
    "You almost had it. Probably.",
    "Let's pretend that didn't happen.",
    "A moment of silence for that attempt.",
    "The board has a sense of humor.",
    "Some lessons are learned the hard way.",
    "Well, that's embarrassing.",
    "Better luck next time.",
    "You have discovered a new way to lose.",
    "At least you made progress. Sort of.",
    "The path was right there.",
    "A sacrifice to the colors.",
    "Maybe the next attempt will be different."
];

function getDeathMessage() {
    let index;

    do {
        index = Math.floor(Math.random() * deathMessages.length);
    } while (index === lastDeathMessage);

    lastDeathMessage = index;

    return deathMessages[index];
}


// ------------------------------------
// MESSAGES
// ------------------------------------

function showMessage(message, type = "neutral") {
    messageElement.textContent = message;
    messageElement.className = `game-message ${type}-message`;
    messageElement.hidden = false;
}

function clearMessage() {
    messageElement.hidden = true;
    messageElement.textContent = "";
    messageElement.className = "game-message neutral-message";
}


// ------------------------------------
// WELCOME SCREEN
// ------------------------------------

function showWelcomeScreen() {
    boardElement.innerHTML = "";

    const welcome = document.createElement("div");

    welcome.style.gridColumn = "1 / -1";
    welcome.style.minHeight = "450px";
    welcome.style.display = "flex";
    welcome.style.flexDirection = "column";
    welcome.style.alignItems = "center";
    welcome.style.justifyContent = "center";
    welcome.style.textAlign = "center";
    welcome.style.padding = "30px";
    welcome.style.borderRadius = "14px";
    welcome.style.background =
        "radial-gradient(circle at center, #292743, #171a29)";
    welcome.style.border = "1px solid #393650";

    welcome.innerHTML = `
        <div style="font-size: 48px; margin-bottom: 15px;">
            <span style="color:#8467ff">●</span>
            <span style="color:#388bff">●</span>
            <span style="color:#f05cae">●</span>
            <span style="color:#ff9c42">●</span>
            <span style="color:#45cf91">●</span>
        </div>

        <h2 style="font-size: 28px; margin: 0 0 12px;">
            Ready to Play?
        </h2>

        <p style="color: #aab0c8; max-width: 300px; line-height: 1.7;">
            Every color has a purpose.
            Every move matters.
            Can you find the path to the finish?
        </p>

        <div style="
            margin-top: 25px;
            color: #777e9a;
            font-size: 12px;
            letter-spacing: 2px;
            text-transform: uppercase;
        ">
            Your adventure starts here
        </div>
    `;

    boardElement.appendChild(welcome);
}


// ------------------------------------
// DRAW BOARD
// ------------------------------------

function drawBoard() {
    boardElement.innerHTML = "";

    const colors = {
        R: "red",
        S: "pink",
        G: "green",
        g: "gray",
        O: "orange",
        B: "blue",
        b: "blue",
        P: "purple",
        Y: "yellow",
        D: "black"
    };

    let tileIndex = 0;

    for (let y = board.length - 1; y >= 0; y--) {
        for (let x = 0; x < board[y].length; x++) {
            const cell = board[y][x];

            const tile = document.createElement("div");
            tile.classList.add("tile");
            tile.style.setProperty("--tile-index", tileIndex++);

            tile.dataset.x = x;
            tile.dataset.y = y;

            if (colors[cell]) {
                tile.classList.add(colors[cell]);
            }

            if (cell === "0") {
                tile.style.background = "white";
                tile.style.borderRadius = "3px";
            }

            if (x === playerX && y === playerY) {
                tile.classList.add("player");
                tile.title = "Player";
            }

            boardElement.appendChild(tile);
        }
    }

    keepPlayerVisible();
}


// ------------------------------------
// KEEP PLAYER VISIBLE
// ------------------------------------

function keepPlayerVisible() {
    const playerIndex =
        (board.length - 1 - playerY) * 10 + playerX;

    const playerTile = boardElement.children[playerIndex];

    if (!playerTile || !boardViewport) return;

    const tileRect = playerTile.getBoundingClientRect();
    const viewportRect = boardViewport.getBoundingClientRect();

    if (tileRect.top < viewportRect.top) {
        boardViewport.scrollTop += tileRect.top - viewportRect.top;
    } else if (tileRect.bottom > viewportRect.bottom) {
        boardViewport.scrollTop += tileRect.bottom - viewportRect.bottom;
    }
}


// ------------------------------------
// UPDATE STATS
// ------------------------------------

function updateMoves() {
    movesElement.textContent = moves;
}

function updateDeaths() {
    deathsElement.textContent = deaths;
}


// ------------------------------------
// START A NEW GAME
// ------------------------------------

function startGame() {
    stopMinigame();

    const num = Number(boardSizeInput.value);

    if (!Number.isInteger(num) || num < 1) {
        showMessage("ENTER A VALID BOARD HEIGHT", "neutral");
        boardSizeInput.focus();
        return;
    }

    const result = createBoard(num);

    board = result.board;
    answer = result.answer;

    playerX = 0;
    playerY = 0;

    moves = 0;
    deaths = 0;
    scent = "lemon";

    sliding = false;
    gameStarted = true;
    gameFinished = false;

    winOverlay.hidden = true;
    deathOverlay.hidden = true;
    minigameOverlay.hidden = true;

    boardElement.classList.remove("victory", "death-shake");
    deathCard.className = "death-card";

    clearMessage();
    updateMoves();
    updateDeaths();
    drawBoard();

    startButton.textContent = "Restart Game";
}


// ------------------------------------
// RETRY CURRENT BOARD
// ------------------------------------

function retryGame() {
    if (board.length === 0) return;

    stopMinigame();

    playerX = 0;
    playerY = 0;

    scent = "lemon";

    sliding = false;
    gameStarted = true;
    gameFinished = false;

    deathOverlay.hidden = true;
    winOverlay.hidden = true;
    minigameOverlay.hidden = true;

    boardElement.classList.remove("victory", "death-shake");
    deathCard.className = "death-card";

    clearMessage();
    drawBoard();

    startButton.textContent = "Restart Game";
}


// ------------------------------------
// PLAYER MOVEMENT
// ------------------------------------

function movePlayer(dx, dy) {
    if (!gameStarted || sliding || gameFinished) return;

    const nextX = playerX + dx;
    const nextY = playerY + dy;

    if (
        nextX < 0 || nextX >= 10 ||
        nextY < 0 || nextY >= board.length
    ) {
        return;
    }

    const nextTile = board[nextY][nextX];

    if (nextTile === "R") return;

    playerX = nextX;
    playerY = nextY;

    moves++;
    updateMoves();
    clearMessage();

    handleCurrentTile(dx, dy);
}


// ------------------------------------
// TAP MOVEMENT
// ------------------------------------

boardElement.addEventListener("click", (event) => {
    const tile = event.target.closest(".tile");

    if (!tile || !gameStarted || sliding || gameFinished) return;

    const targetX = Number(tile.dataset.x);
    const targetY = Number(tile.dataset.y);

    const dx = targetX - playerX;
    const dy = targetY - playerY;

    // Only allow one adjacent tile in one of four directions.
    if (Math.abs(dx) + Math.abs(dy) !== 1) return;

    movePlayer(dx, dy);
});


// ------------------------------------
// TILE EFFECTS
// ------------------------------------

function handleCurrentTile(dx, dy) {
    const currentTile = board[playerY][playerX];

    if (currentTile === "Y" || currentTile === "b") {
        die("yellow");
        return;
    }

    if (currentTile === "B" && scent === "orange") {
        die("orange");
        return;
    }

    if (currentTile === "P") {
        scent = "lemon";
        drawBoard();

        sliding = true;

        setTimeout(() => {
            if (gameFinished) return;

            const nextX = playerX + dx;
            const nextY = playerY + dy;

            if (
                nextX >= 0 && nextX < 10 &&
                nextY >= 0 && nextY < board.length &&
                board[nextY][nextX] !== "R"
            ) {
                playerX = nextX;
                playerY = nextY;

                moves++;
                updateMoves();

                sliding = false;
                handleCurrentTile(dx, dy);
            } else {
                sliding = false;
                drawBoard();
            }
        }, 250);

        return;
    }

    if (currentTile === "O") {
        scent = "orange";
    }

    if (currentTile === "G") {
        startMinigame();
        return;
    }

    if (playerY === board.length - 1) {
        winGame();
        return;
    }

    drawBoard();
}


// ------------------------------------
// GREEN MINIGAME VARIABLES
// ------------------------------------

const MINI_WIDTH = 520;
const MINI_HEIGHT = 360;
const MINI_LANES = 13;
const MINI_DURATION = 10000;

let minigameActive = false;
let minigameAnimation = null;
let minigameStartTime = 0;
let minigameLastTime = 0;
let minigameSpawnTimer = 0;
let minigamePlayerLane = 6;
let minigameBullets = [];


// ------------------------------------
// START MINIGAME
// ------------------------------------

function startMinigame() {
    gameStarted = false;
    minigameActive = true;

    minigameOverlay.hidden = false;

    minigamePlayerLane = 6;
    minigameBullets = [];

    minigameStartTime = performance.now();
    minigameLastTime = minigameStartTime;
    minigameSpawnTimer = 0;

    minigameTimer.textContent = "10.0";

    drawMinigame();

    minigameAnimation = requestAnimationFrame(updateMinigame);
}


// ------------------------------------
// DRAW MINIGAME
// ------------------------------------

function drawMinigame() {
    const ctx = minigameContext;

    ctx.clearRect(0, 0, MINI_WIDTH, MINI_HEIGHT);

    ctx.fillStyle = "#08090d";
    ctx.fillRect(0, 0, MINI_WIDTH, MINI_HEIGHT);

    const laneWidth = MINI_WIDTH / MINI_LANES;

    // Subtle lane guides.
    ctx.strokeStyle = "#ffffff12";
    ctx.lineWidth = 1;

    for (let i = 1; i < MINI_LANES; i++) {
        ctx.beginPath();
        ctx.moveTo(i * laneWidth, 0);
        ctx.lineTo(i * laneWidth, MINI_HEIGHT);
        ctx.stroke();
    }

    // Green boundaries.
    ctx.fillStyle = "#45cf91";
    ctx.fillRect(0, 0, MINI_WIDTH, 5);
    ctx.fillRect(0, MINI_HEIGHT - 5, MINI_WIDTH, 5);

    // Falling red projectiles.
    ctx.fillStyle = "#ed4545";

    for (const bullet of minigameBullets) {
        const bulletX = bullet.lane * laneWidth + laneWidth / 2;

        ctx.fillRect(
            bulletX - 8,
            bullet.y,
            16,
            24
        );
    }

    // Player.
    const playerX =
        minigamePlayerLane * laneWidth + laneWidth / 2;

    ctx.fillStyle = "#388bff";
    ctx.fillRect(
        playerX - 13,
        MINI_HEIGHT - 43,
        26,
        26
    );

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.strokeRect(
        playerX - 13,
        MINI_HEIGHT - 43,
        26,
        26
    );
}


// ------------------------------------
// UPDATE MINIGAME
// ------------------------------------

function updateMinigame(timestamp) {
    if (!minigameActive) return;

    const elapsed = timestamp - minigameStartTime;
    const delta = Math.min(timestamp - minigameLastTime, 40) / 1000;

    minigameLastTime = timestamp;

    const remaining = Math.max(0, MINI_DURATION - elapsed);

    minigameTimer.textContent = (remaining / 1000).toFixed(1);

    // Spawn a projectile every 250 milliseconds.
    minigameSpawnTimer += delta * 1000;

    while (minigameSpawnTimer >= 130) {
        minigameSpawnTimer -= 130;

        const lane = Math.floor(Math.random() * MINI_LANES);

        minigameBullets.push({
            lane,
            y: -25,
            speed: 380 + Math.random() * 170
        });

        // 55% chance to spawn a second projectile.
        if (Math.random() < 0.55) {
            const nearbyLane = Math.max(
                0,
                Math.min(
                    MINI_LANES - 1,
                    lane + (Math.random() < 0.5 ? -1 : 1)
                )
            );

            minigameBullets.push({
                lane: nearbyLane,
                y: -25,
                speed: 380 + Math.random() * 170
            });
        }

        // 20% chance to spawn a third projectile.
        if (Math.random() < 0.20) {
            minigameBullets.push({
                lane: Math.floor(Math.random() * MINI_LANES),
                y: -25,
                speed: 380 + Math.random() * 170
            });
        }
    }

    // Move projectiles downward.
    for (const bullet of minigameBullets) {
        bullet.y += bullet.speed * delta;
    }

    minigameBullets = minigameBullets.filter(
        bullet => bullet.y < MINI_HEIGHT + 30
    );

    // Check collisions.
    const playerTop = MINI_HEIGHT - 43;
    const playerBottom = playerTop + 26;

    for (const bullet of minigameBullets) {
        if (
            bullet.lane === minigamePlayerLane &&
            bullet.y + 24 >= playerTop &&
            bullet.y <= playerBottom
        ) {
            finishMinigame(false);
            return;
        }
    }

    drawMinigame();

    if (remaining <= 0) {
        finishMinigame(true);
        return;
    }

    minigameAnimation = requestAnimationFrame(updateMinigame);
}


// ------------------------------------
// MOVE MINIGAME PLAYER
// ------------------------------------

function moveMinigamePlayer(direction) {
    if (!minigameActive) return;

    minigamePlayerLane += direction;

    minigamePlayerLane = Math.max(
        0,
        Math.min(MINI_LANES - 1, minigamePlayerLane)
    );

    drawMinigame();
}

minigameLeftButton.addEventListener("click", () => {
    moveMinigamePlayer(-1);
});

minigameRightButton.addEventListener("click", () => {
    moveMinigamePlayer(1);
});


// ------------------------------------
// FINISH MINIGAME
// ------------------------------------

function finishMinigame(success) {
    if (!minigameActive) return;

    stopMinigame();

    if (success) {
        // Successfully completed green tile.
        board[playerY][playerX] = "g";

        minigameOverlay.hidden = true;

        gameStarted = true;
        gameFinished = false;

        drawBoard();

        if (playerY === board.length - 1) {
            winGame();
        }
    } else {
        minigameOverlay.hidden = true;
        die("red");
    }
}


// ------------------------------------
// STOP MINIGAME
// ------------------------------------

function stopMinigame() {
    minigameActive = false;

    if (minigameAnimation !== null) {
        cancelAnimationFrame(minigameAnimation);
        minigameAnimation = null;
    }

    minigameBullets = [];
}


// ------------------------------------
// DEATH
// ------------------------------------

function die(type) {
    if (gameFinished) return;

    stopMinigame();

    gameStarted = false;
    sliding = false;
    gameFinished = true;

    deaths++;
    updateDeaths();

    const messageTypes = {
        orange: "orange",
        yellow: "yellow",
        red: "red"
    };

    const messageType = messageTypes[type] || "red";

    drawBoard();

    boardElement.classList.remove("death-shake");
    void boardElement.offsetWidth;
    boardElement.classList.add("death-shake");

    deathCard.querySelector("p").textContent = getDeathMessage();
    deathCard.className = `death-card ${messageType}-death`;

    startButton.textContent = "Try Again";

    setTimeout(() => {
        if (gameFinished) {
            deathOverlay.hidden = false;
        }
    }, 450);
}


// ------------------------------------
// VICTORY
// ------------------------------------

function winGame() {
    stopMinigame();

    gameStarted = false;
    sliding = false;
    gameFinished = true;

    drawBoard();

    boardElement.classList.add("victory");

    showMessage("LEVEL COMPLETE", "neutral");

    setTimeout(() => {
        if (gameFinished) {
            winOverlay.hidden = false;
        }
    }, 700);

    startButton.textContent = "Play Again";
}


// ------------------------------------
// KEYBOARD CONTROLS
// ------------------------------------

document.addEventListener("keydown", (event) => {
    const controls = {
        ArrowUp: [0, 1],
        ArrowDown: [0, -1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0]
    };

    if (minigameActive) {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            moveMinigamePlayer(-1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            moveMinigamePlayer(1);
        }

        return;
    }

    if (controls[event.key] && gameStarted) {
        event.preventDefault();

        const [dx, dy] = controls[event.key];
        movePlayer(dx, dy);
    }
});


// ------------------------------------
// BUTTONS
// ------------------------------------

startButton.addEventListener("click", startGame);
playAgainButton.addEventListener("click", startGame);
deathRetryButton.addEventListener("click", retryGame);


// ------------------------------------
// INITIAL SCREEN
// ------------------------------------

showWelcomeScreen();
