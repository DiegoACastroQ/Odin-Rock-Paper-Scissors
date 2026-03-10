const RockButton = document.getElementById('rock')
const PaperButton = document.getElementById('paper')
const ScissorsButton = document.getElementById('scissors')
const RetryButton = document.getElementById('retry')
const WinText = document.getElementById('win')
const LoseText = document.getElementById('lose')
const TieText = document.getElemtbyId('tie')
let Keepgoing= true;

function ComputerSelection(Selection) {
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
    let Result="Idk"
    switch (User) {
        case "Rock":
            if (Computer= "Rock") {
               Result= "Tie";
            } else if (Computer= "Paper") {
                Result= "Lose";
            } else if (Computer= "Scissors") {
                Result= "Win";
            } 
                
            break;
        case "Paper":
         if (Computer= "Rock") {
                Result= "Win";
            } else if (Computer= "Paper") {
                Result= "Tie";
            } else if (Computer= "Scissors") {
                Result= "Lose";
            } 
        break;
        case "Scissors":
         if (Computer= "Rock") {
                Result= "Lose";
            } else if (Computer= "Paper") {
                Result= "Win";
            } else if (Computer= "Scissors") {
                Result= "Tie";
            } 
            break;
    }
    return Result;  
}
while (Keepgoing=true) {
 let ComputerSelection = ComputerSelection();
RockButton.addEventListener("click",()=> {
    let UserSelection="Rock";
});
PaperButton.addEventListener("click",()=> {
    let UserSelection="Paper";
});
ScissorsButton.addEventListener("click",()=> {
    let UserSelection="Scissors";
});
let FinalResult=Game(UserSelection,Selection)
console.log(FinalResult);
}