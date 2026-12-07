let guessNum=Math.floor(Math.random()*10);
let userNum;
let attempt=3;
let isGameFinished=false;
initialise();


function initialise(){

document.getElementById("enter").innerText="Please Guess A Number";
document.getElementById("enter").style.display="block";
}

console.log(guessNum);


function take(){
    if(isGameFinished){
        return;
    }
    
    userNum=document.getElementById("userNum").value;
    if (userNum === "" || isNaN(userNum)) {
        console.log("Working");
        document.getElementById("enter").style.textShadow = "0 0 10px red";
        return;
    }

    userNum=Number(userNum);

    if(userNum!==guessNum){
        user_check();
        if(attempt==0){
            console.log("finsished.");
            document.getElementById("over").innerText="Game Over";
            document.getElementById("lose-image").style.display="block";
            gamefinished();
            return;
        }
        console.log("Hello world");
    }

    if(userNum===guessNum){
        success();
        return;
    }
}

function not_equal(){
        document.getElementById("display").innerText = "Wrong guess! Try again.";
        document.getElementById("userNum").value="";
        document.getElementById("num").innerText=attempt;
}

function user_check(){

    if(userNum>guessNum){
            console.log("greater");
            document.getElementById("guess-result").innerText="You are guessing little high.";
            attempt--;
            not_equal();
        }
    else if(userNum<guessNum){
            console.log("smaller");
            document.getElementById("guess-result").innerText="You are guessing little low.";
            attempt--;
            not_equal();
        }
}

function success(){
        document.getElementById("display").innerText="Congratulations! Correct guess!";
        document.getElementById("guess-result").innerText="";
        document.getElementById("userNum").value="";
        document.getElementById("over").innerText="Hurrey";
        document.getElementById("win-image").style.display="block";
        gamefinished();
}

function gamefinished(){
        document.getElementById("over").style.display="inline-block";
        document.getElementById("enter").style.display="none";
        document.getElementById("userNum").readOnly=true;
        document.getElementById("userNum").placeholder="Restart To Play Again.";
        document.getElementById("guess-result").innerText="";
        document.getElementById("click").disabled=true;
        isGameFinished=true;
        return;
}

function restart(){
    guessNum=Math.floor(Math.random()*10);
    console.log(guessNum);
    attempt=3;
    
    document.getElementById("guess-result").innerText="";
    document.getElementById("num").innerText=attempt;
    document.getElementById("display").innerText = "";
    document.getElementById("over").style.display="none";
    document.getElementById("lose-image").style.display="none";
    document.getElementById("win-image").style.display="none";
    document.getElementById("userNum").placeholder="Enter a Number";
    document.getElementById("userNum").readOnly=false;
    document.getElementById("click").disabled=false;
    isGameFinished=false;
    initialise();
}