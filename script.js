const RockButton = document.querySelector('#rock')
const PaperButton = document.querySelector('#paper')
const ScissorsButton = document.querySelector('#scissors')
const WinText = document.querySelector('#win')
const TieText = document.querySelector('#tie')
const LoseText = document.querySelector('#lose')
const UserHand = document.querySelector('#user-hand')
const ComputerHand = document.querySelector('#computer-hand')
const Playerscore =document.querySelector('#playerscore');
const Computerscore =document.querySelector('#computerscore');
const buttons=document.querySelector('#buttonContainer')
const delay =(ms)=> new Promise((resolve => setTimeout(resolve,ms)));
let Counter = [0,0];

//Selection of Computer
function ComputerSelection() {
    let Selection="";
    let numberselection= Math.floor(Math.random()*3 + 1);
    switch (numberselection) {
        case 1:
            Selection="Rock";
            break;
        case 2:
            Selection="Paper";
            break;
        default:
            Selection="Scissors";
            break;
    }    
    return Selection;
}
//Game Logic
async function Playround(selection) {
    RockButton.disabled=true;
    PaperButton.disabled=true;
    ScissorsButton.disabled=true;
     restart();
 UserSelection=selection;
 computerSelection = ComputerSelection();
 await Wait();
 await delay(1000);
 ChangeHands(UserSelection,computerSelection);
 await delay(2000);
 removehands();
 let FinalResult=Game(UserSelection,computerSelection)
 ShowResult(FinalResult);
 Playerscore.textContent=Counter[0];
 Computerscore.textContent=Counter[1];
 RockButton.disabled=false;
    PaperButton.disabled=false;
    ScissorsButton.disabled=false;
 
}
function Game(User,Computer) {
    switch (User) {
        case "Rock":
            if (Computer=== "Rock") {
               let Result= "Tie";
               return Result;
            } else if (Computer=== "Paper") {
                let Result= "Lose";
                return Result;
            } else if (Computer=== "Scissors") {
                let Result= "Win";
                return Result;
            } 
                
            break;
        case "Paper":
         if (Computer==="Rock") {
                let Result= "Win";
                return Result;
            } else if (Computer=== "Paper") {
                let Result= "Tie";
                return Result;
            } else if (Computer=== "Scissors") {
               let Result= "Lose";
               return Result;
            } 
        break;
        case "Scissors":
         if (Computer=== "Rock") {
                let Result= "Lose";
                return Result;
            } else if (Computer==="Paper") {
                let Result= "Win";
                return Result;
            } else if (Computer==="Scissors") {
                let Result= "Tie";
                return Result;
            } 
            break;
    }
    return Result;  
}
//Layout
function ChangeHands(User,Computer) {
    switch (User) {
        case "Rock":
            UserHand.src='./images/Rock.png';
            break;
        case "Paper":
            UserHand.src='./images/paper.png';
            break;
        case "Scissors":
            UserHand.src='./images/Scissors.png';
            break;
        
    }
    switch (Computer) {
        case "Rock":
            ComputerHand.src='./images/Rock.png';
            break;
        case "Paper":
            ComputerHand.src='./images/paper.png';
            break;
        case "Scissors":
            ComputerHand.src='./images/Scissors.png';
            break;
        
    }
}
function removehands() {
    UserHand.classList.add('hidden')
         ComputerHand.classList.add('hidden')
}
function restart() {
    UserHand.classList.remove('hidden')
    ComputerHand.classList.remove('hidden')
    WinText.classList.add('hidden');
    LoseText.classList.add('hidden');
    TieText.classList.add('hidden');
    ComputerHand.src='./images/Rock.png';
    UserHand.src='./images/Rock.png';
}
function Wait() {
    return new Promise((resolve) => {
        UserHand.classList.add('animation-shake');
        ComputerHand.classList.add('animation-shake');
    
    function cleanup() {
         UserHand.classList.remove('animation-shake');
         ComputerHand.classList.remove('animation-shake');
         resolve();
    }
    UserHand.addEventListener('animationend',cleanup,{once:true})
})
}
function ShowResult(Result) {
    switch (Result) {
        case "Tie":
            Counter[0]=0;
            Counter[1]=0;
            TieText.classList.remove('hidden');
            LoseText.classList.add('hidden');
            WinText.classList.add('hidden');
        break;
        case "Win":
            Counter[0]++;
            TieText.classList.add('hidden');
            LoseText.classList.add('hidden');
            WinText.classList.remove('hidden');
        break;
        case "Lose":
        Counter[1]++;
            TieText.classList.add('hidden');
            LoseText.classList.remove('hidden');
            WinText.classList.add('hidden');
        break;
        
    }
    
}
// Event listeners
let computerSelection;
let UserSelection="";
RockButton.addEventListener("click",()=>{
    Playround("Rock");
});
PaperButton.addEventListener("click",()=>{
    Playround("Paper");
});
ScissorsButton.addEventListener("click",()=>{
    Playround("Scissors");
});

