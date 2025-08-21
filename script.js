console.log("Hello, World!");

let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset-btn");
let message = document.querySelector(".msg-container");
let newButton = document.querySelector(".new-btn");
let winnerMsg = document.querySelector(".winner");
let drawMsg = document.querySelector(".draw");

console.log(boxes);
let turnO = true; // playerX, playerO
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
boxes.forEach((box)=>{
box.addEventListener("click", () => {
    if (turnO){
        box.innerText = "O";
        turnO = false; 
    } else{
        box.innerText = "X";
        turnO = true;
    }
    box.disabled = true;
    checkWinner();
    checkDraw();
});
});

const checkWinner  = ()=>{
   for(let pattern of winPatterns){
    let first  = boxes [pattern[0]].innerText;
    let second = boxes [pattern[1]].innerText;
    let third = boxes [pattern[2]].innerText;


    if (first != "" && second !=  "" && third != "") {
        if ( first === second && second === third){
            console.log('winner')
            showWinner(first);
        }
    }
   }
};






const checkDraw = () => {
    // Check if all boxes are filled and there is no winner
    let isDraw = true;
    boxes.forEach((box) => {
        if (box.innerText === "") {
            isDraw = false;
        }
    });
    // Only show draw if there is no winner message
    if (isDraw && winnerMsg.innerText === "") {
        showDraw();
    }
};

const disableBoxes =() =>{
    boxes.forEach((box) => {
        box.disabled = true;
    });
}
const enableBoxes =()=>{
    boxes.forEach((box)=>{
        box.disabled =false;
        box.innerText = "";
    })
}

const showWinner = (winner)=>{
winnerMsg.innerText = `Congratulations, Winner is ${winner}`
message.classList.remove("hide");
disableBoxes();
}

const showDraw = ()=>{
    drawMsg.innerText= "sorry match is  draw"
    message.classList.remove("hide");
    winnerMsg.innerText = "";
    disableBoxes();
}

const resetButton =()=>{
    turnO = true;
    enableBoxes();
    message.classList.add("hide")
}
reset.addEventListener("click", resetButton);

const newBtn =()=>{
    turnO = true;
enableBoxes();
message.classList.add("hide");
drawMsg.innerText = "";
winnerMsg.innerText = "";
}
newButton.addEventListener("click" , newBtn)
