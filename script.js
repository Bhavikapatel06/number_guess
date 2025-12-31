let randomNumber = Math.floor(Math.random() * 100) +1;
let attempts = 0;

function checkGuess(){
    const guess = Number(document.getElementById("number").value);
    const msg = document.getElementById("msg");
    attempts++;
    if(!guess) {
        msg.textContent = "enter a number..";
    }
    else if(guess < randomNumber){
        msg.textContent = "too low";
    }
    else if(guess > randomNumber){
        msg.textContent = "too high";      
    }
    else{
        msg.textContent = `Correct! You guessed it in ${attempts} attempts.`;
    }
}

function restartGame(){
    randomNumber = Math.floor(Math.random() * 100) +1;
    attempts = 0;
    document.getElementById("msg").textContent = "";
    document.getElementById("number").value = "";
}
