let boxes = document.querySelectorAll(".box");
let reset= document.querySelector("#reset");
let t0 = true;// if its true then 0 turn else x turn
let winnerfound = false; // ADDED: you forgot to declare this

const pattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],
    [2,4,6],
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
      //  console.log("box clicked");
        box.innerText="ABCD";//when we click the box  change the value;
        if(t0==true){// true rhen 0turn and he mark 0
            box.innerText ="O";
            t0=false; // then we have to make it false to continue the game
           
        } else{
            box.innerText ="X";
            t0=true;// this will contineu;

        } 
        box.disabled = true; // this will help to make the event disabled after one click
        WinCheck();
    });
});

const WinCheck =()=>{
    winnerfound = false; // reset every time

    for(let pat of pattern){
        let box1 = boxes[pat[0]].innerText;
        let box2 = boxes[pat[1]].innerText;
        let box3 = boxes[pat[2]].innerText;

        if(box1 !="" && box2!= "" && box3 !=""){
            if(box1==box2 && box2==box3){
                alert(`${box1} has won the game`);
                boxes.forEach((box)=>{
                    box.disabled = true;// to stop the game 
                });
                winnerfound = true; // FIXED
                break;
            }
        }
    }

    if(winnerfound == false){
        let filled = true; // FIXED: tie logic must start as true
        
        boxes.forEach((box)=>{
      
            if(box.innerText == ""){
                filled = false;
            }
        });

        if(filled){
            alert("Match is Drawn");
        }
    }
};

//  reset must NOT be inside WinCheck otherwise it will not work properly
reset.addEventListener("click", () => {

    boxes.forEach((box) => {
        box.innerText = "";// to clear the box 
        box.disabled = false; // to enable the game
    });

    t0 = true;// to make 0 turn again
    winnerfound = false; // reset winner state
});
