let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset-btn");
let Winner = document.querySelector(".win");
let newgame = document.querySelector(".new-game");
let container2 = document.querySelector(".container2");

let turnO = true; //playerX and playerO
let count = 0;

let winningPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetgame = () => {
    turnO = true;
    enableboxes();
    container2.classList.add("hide");
    count=0;
}


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO){
            box.innerText="X";
            turnO=false;
            count++;
        }
        else{
            box.innerText="O";
            turnO=true;
            count++;
        }
        box.disabled = true;

        checkWinner();
        checkDraw();
    });
});

const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const showWinner = (winner) => {
    Winner.innerText = `Congratulations!! Winner is ${winner}`;
    container2.classList.remove("hide");
    disableboxes();
}

const checkDraw = () => {
    if(count == 9){
      Winner.innerText = "Oops !!! It's a Draw";
      container2.classList.remove("hide");
      disableboxes();
    }
}

const checkWinner = () => {
     for(let pattern of winningPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val);
            }
        }
     }
};

resetbtn.addEventListener("click",resetgame);
newgame.addEventListener("click",resetgame);