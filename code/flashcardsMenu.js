
var colors = ["#ffadad","#ffd6a5","#fdffb6","#caffbf","#9bf6ff","#a0c4ff","#bdb2ff","#ffc6ff"]

function generateQuestionButtons() {

    var container = document.getElementById("buttonArea");
    var p = 0;
    for(const question of JSON.parse(localStorage.getItem("questionSet"))){
        createButton(container,question[0][1],p,question[1].length);
        p+=1;
        if(p >= 7){p = 0;}
    }

}
function createButton(container,displayName,colorIndex,totalNumber) {
    var button = document.createElement("BUTTON");
    button.innerText = displayName;
    button.onclick = onButtonClick;
    button.style.backgroundColor = colors[colorIndex]

    container.appendChild(button);
}

function onButtonClick() {
    const button = event.currentTarget;
    localStorage.setItem("file",JSON.stringify(generateRandomQuestion(100,button.innerText)));
    window.open("../pages/flashcardQuizPage.html", "_self");
}

