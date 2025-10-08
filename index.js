options=["rock","paper","scissors"]
const player=document.getElementById("player")
const computer=document.getElementById("computer")
const resultdisplay=document.getElementById("results")
const playerCount=document.getElementById("playerCount")
const computerCount=document.getElementById("computerCount")
let wins=0
let loss=0
function choice(gameChoice){
    const computerchoice=options[Math.floor(Math.random()*3)]
    let results=""
    console.log(computerchoice)
    if(gameChoice===computerchoice){
        results="it's a Tie"
        

    }
    else{
        switch(gameChoice){
            case "rock":
                results= computerchoice==="scissors" ? "You win":"You Lose"
                break;
            case "paper":
                results= computerchoice==="rock" ? "You win":"You Lose"
                break;
            case "scissors":
                results= computerchoice==="paper" ? "You win":"You Lose"
                break;
        }
    }
    resultdisplay.classList.remove("win","loss")
    switch(results){
        case "You win":
            wins++
            resultdisplay.classList.add("win")
        break;
        case "You Lose":
            loss++
            resultdisplay.classList.add("loss")
        break;
    }
    resultdisplay.textContent=results
    player.textContent=`PLAYER:${gameChoice}`;
    computer.textContent=`COMPUTER:${computerchoice}`;
    playerCount.textContent=`${wins}`
    computerCount.textContent=`${loss}`

}
