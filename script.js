let boxes = document.querySelectorAll('.box');
let reset_btn = document.getElementById('reset-btn');
let new_btn=document.querySelector('.new-btn');
let win_msg=document.querySelector('.win-msg');
let msg_container=document.querySelector('.msg-container');




let turnO = true;  // O starts first
let count = 0;

const winPtrn = [
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8]
];

boxes.forEach((box) => {
  box.addEventListener('click', () => {
    

    if (turnO) {     
        
        
        

      box.innerText = 'O';
      
    box.classList.add('red');
      box.classList.remove('blue');
      turnO = false;
    } else {        
      box.innerText = 'X';
      box.classList.add('blue');
      box.classList.remove('red');
      
      turnO = true;
      

    }

    box.disabled = true;
    count++;

    checkWinner();
  });
});

const checkWinner = () => {
  for (let ptrn of winPtrn) {
    let ps1 = boxes[ptrn[0]].innerText;
    let ps2 = boxes[ptrn[1]].innerText;
    let ps3 = boxes[ptrn[2]].innerText;

    if (ps1 !== "" && ps2 !== "" && ps3 !== "") {
      if (ps1 === ps2 && ps2 === ps3) {
    
        win_msg.innerText=(`🎉 Congratulations! Winner is ${ps1}`);
        msg_container.classList.remove('hide');
    
        
        
            setTimeout(() => {


                     alert(`🎉 Congratulations! Winner is ${ps1}`);
                     alert("Click new Game button to start new game!");
                            }, 200);
        // // Disable all boxes after win
        boxes.forEach((b) => b.disabled = true);
        return;
      }
    }
  }

  // If all 9 boxes clicked and no winner found
  if (count === 9) {
    win_msg.innerText=("😐 It's a draw!");
    msg_container.classList.remove('hide');
    setTimeout(()=>{
    alert("😐 It's a draw!"); 
    alert("Click new game button to start new game!");
    console.log("😐 It's a draw!");
    },300);
  }
};


reset_btn.addEventListener('click',newAndRest_btn );
new_btn.addEventListener('click',newAndRest_btn );

function newAndRest_btn()
{
  boxes.forEach((box) =>
  {
    box.innerText="";
    box.disabled=false;
  });
  turnO=true;
  count=0;
  msg_container.classList.add('hide');

}