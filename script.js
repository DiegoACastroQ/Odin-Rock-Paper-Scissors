const RockButton = document.querySelector('#rock')
const PaperButton = document.querySelector('#paper')
const ScissorsButton = document.querySelector('#scissors')
const RetryButton = document.querySelector('#retry')
const WinText = document.querySelector('#lose')
const TieText = document.querySelector('#tie')
let Keepgoing= true;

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
let computerSelection;
let UserSelection="";
RockButton.addEventListener("click",()=> {
 UserSelection="Rock";
 computerSelection = ComputerSelection();
 let FinalResult=Game(UserSelection,computerSelection)
console.log(FinalResult);
});
PaperButton.addEventListener("click",()=> {
 UserSelection="Paper";
 computerSelection = ComputerSelection();
 let FinalResult=Game(UserSelection,computerSelection)
console.log(FinalResult);
});
ScissorsButton.addEventListener("click",()=> {
 UserSelection="Scissors";
 computerSelection = ComputerSelection();
 let FinalResult=Game(UserSelection,computerSelection)
console.log(FinalResult);
});

