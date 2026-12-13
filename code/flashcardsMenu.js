
var colors = ["#ffadad","#ffd6a5","#fdffb6","#caffbf","#9bf6ff","#a0c4ff","#bdb2ff","#ffc6ff"]

function generateQuestionButtons() {

    var container = document.getElementById("buttonArea");
    var p = 0;
    var i =0;
    for(const question of JSON.parse(localStorage.getItem("questionSet"))){
        createButton(container,question[0][1],p,question[1].length,i);
        p+=1;
        i+=1;
        if(p >= 7){p = 0;}
    }

}
function createButton(container,displayName,colorIndex,totalNumber,i) {
    var div = document.createElement("div");
    var button = document.createElement("BUTTON");
    button.innerText = displayName;
    button.onclick = onButtonClick;
    button.style.backgroundColor = colors[colorIndex];
    var description = document.createElement("p");
    description.innerText = "100%";
    var description2 = document.createElement("p");
    description2.innerText = totalNumber+" ot.";
    description.style.top = (140*(i+1))+(i*14)+"px";
    description.style.left = "40px";
    description2.style.top = (140*(i+1))+(i*14)+"px";
    description2.style.right = "40px";

    div.appendChild(button);
    div.appendChild(description);
    div.appendChild(description2);

    container.appendChild(div);
}

function onButtonClick() {
    const button = event.currentTarget;
    localStorage.setItem("file",JSON.stringify(generateRandomQuestion(100,button.innerText)));
    window.open("../pages/flashcardQuizPage.html", "_self");
}

