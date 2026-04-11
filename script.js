const RockButton = document.querySelector('#rock')
const PaperButton = document.querySelector('#paper')
const ScissorsButton = document.querySelector('#scissors')
const WinText = document.querySelector('#win')
const TieText = document.querySelector('#tie')
const LoseText = document.querySelector('#lose')
let Counter = 0;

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
function ShowResult(Result) {
    switch (Result) {
        case "Tie":
            Counter=0;
            TieText.classList.remove('hidden');
            LoseText.classList.add('hidden');
            WinText.classList.add('hidden');
        break;
        case "Win":
            Counter++;
            TieText.classList.add('hidden');
            LoseText.classList.add('hidden');
            WinText.classList.remove('hidden');
        break;
        case "Lose":
        Counter=0;
            TieText.classList.add('hidden');
            LoseText.classList.remove('hidden');
            WinText.classList.add('hidden');
        break;
        
    }
    
}
// Event listeners
let computerSelection;
let UserSelection="";
RockButton.addEventListener("click",()=> {
 UserSelection="Rock";
 computerSelection = ComputerSelection();
 let FinalResult=Game(UserSelection,computerSelection)
 ShowResult(FinalResult);
console.log(Counter);
});
PaperButton.addEventListener("click",()=> {
 UserSelection="Paper";
 computerSelection = ComputerSelection();
 let FinalResult=Game(UserSelection,computerSelection)
 ShowResult(FinalResult);
console.log(Counter);
});
ScissorsButton.addEventListener("click",()=> {
 UserSelection="Scissors";
 computerSelection = ComputerSelection();
 let FinalResult=Game(UserSelection,computerSelection)
 ShowResult(FinalResult);
console.log(Counter);
});

