let buttonBoxes = document.querySelectorAll(".buttonBox");
let btnReset = document.querySelector("#btnReset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msgContainer");
let msg = document.querySelector("#msg");
let turn0 = true;

const winningPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 4, 6],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8]
];

const resetGame = () => {
    turn0 = true;
    enableboxes();
    msgContainer.style.display = "none";
}

buttonBoxes.forEach((buttonBox) => {
    buttonBox.addEventListener("click", () => {
        console.log("box clcked");
        if (turn0) {
            buttonBox.style.color = "red";
            buttonBox.innerText = "0";
            turn0 = false
        } else {
            buttonBox.style.color = "black";
            buttonBox.innerText = "X";
            turn0 = true;
        }
        buttonBox.disabled = true;
        checkwinner();
    });
});

const disabledBoxes = () => {
    for (let box of buttonBoxes) {
        box.disabled = "true";

    }
}

const enableboxes = () => {
    for (let box of buttonBoxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    msg.innerHTML = `Congratulations, Winner is ${winner}`;
    msgContainer.style.display = "block";
    disabledBoxes();
}

const checkwinner = () => {
    for (let pattern of winningPatterns) {
        let pos1val = buttonBoxes[pattern[0]].innerHTML;
        let pos2val = buttonBoxes[pattern[1]].innerHTML;
        let pos3val = buttonBoxes[pattern[2]].innerHTML;
        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("winner", pos1val);
                showWinner(pos1val);
            }
        }
    }
};

newGameBtn.addEventListener("click", resetGame);
btnReset.addEventListener("click", resetGame);