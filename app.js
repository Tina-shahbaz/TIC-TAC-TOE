const boxes =document.querySelectorAll('.box');
const resetBtn=document.querySelector('#reset-btn');
const newGamebtn =document.querySelector('#new-btn');
const msgcontainer =document.querySelector('.msg-container');
const msg =document.querySelector('#msg');

let turn0=true ;

let winPatterns=[
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8], 
];

const resetGame =()=>{
turn0=true;
enableBoxes();
msgcontainer.classList.add('hide')
}

boxes.forEach((box) => {
    box.addEventListener('click',()=>{
        
     if(turn0){
        box.innerText='0';
        turn0=false;
     }
     else
     {
        box.innerText='x'; 
        turn0=true;
     }
     box.disabled=true;
     checkWinner()
    });
});

const disablBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;   
    }
}


const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText=""
    }
}



const showWinner=(winner)=>{
msg.innerText=`congratulations winner is ${winner}`
msgcontainer.classList.remove('hide')
disablBoxes()
}

const checkWinner= ()=>{
    for( let pattern of winPatterns){

        let pos1Val= boxes[pattern[0]].innerText;
        let pos2Val= boxes[pattern[1]].innerText;
        let pos3Val= boxes[pattern[2]].innerText;
       
        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){

if(pos1Val === pos2Val && pos2Val === pos3Val){
    console.log('you are a winner',pos1Val );
showWinner(pos1Val);

}
        } 
    }
}

newGamebtn.addEventListener('click',resetGame);
resetBtn .addEventListener('click',resetGame);