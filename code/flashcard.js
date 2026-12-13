var isShowingQuestion = true;
var currentQuestion = 0;
var currentQuestionSet=[];
var saved = false;

function onReactionButtonClick(id){
    if(id == "yes"){
        localStorage.setItem("totalCorrect",Number(localStorage.getItem("totalCorrect")) + 1)
    }else{
        localStorage.setItem("totalInCorrect",Number(localStorage.getItem("totalInCorrect")) + 1)
    }
    onFlashcardClick(true);
}

async function loadQuestionSet() {
    currentQuestionSet = (JSON.parse(localStorage.getItem("file")));

    document.getElementById("button").innerHTML = currentQuestionSet[0].question;
    document.getElementById("button").style.fontWeight = "bold";

    setDisplayQuestionNumber();
}
function setNextQuestion(){

    if (isShowingQuestion) {
        document.getElementById("button").innerHTML = currentQuestionSet[currentQuestion].answer;
        document.getElementById("button").style.fontWeight = "normal";
    } else {
        document.getElementById("button").innerHTML = currentQuestionSet[currentQuestion].question;
        document.getElementById("button").style.fontWeight = "bold";
    }
}
function setFirstQuestion() {
    loadQuestionSet();

    document.getElementById("button").onclick = onFlashcardClick;
    document.getElementById("button").style.fontWeight = "bold";

    document.getElementById("yes").style.opacity = 0;
    document.getElementById("no").style.opacity = 0;
    document.getElementById("add").style.opacity = 0;
    document.getElementById("bookmark").style.opacity = 0;

}
function setDisplayQuestionNumber(){
    document.getElementById("displayQuestionNum").innerText=currentQuestion+1 + " z "+currentQuestionSet.length;
}
function onFlashcardClick(iniciatedByButton = false) {
    if ((currentQuestion + 1) == (currentQuestionSet.length) && !isShowingQuestion) {
        window.open("../pages/flashcardsMenu.html", "_self");
    }
    if (isShowingQuestion) {
        setNextQuestion();
        isShowingQuestion = false;
        document.getElementById("yes").style.opacity = 1;
        document.getElementById("no").style.opacity = 1;
        document.getElementById("add").style.opacity = 1;
        document.getElementById("bookmark").style.opacity = 0;
    } else {
        localStorage.setItem("totalQuestions",Number(localStorage.getItem("totalQuestions")) + 1);
        saved = false;
        currentQuestion += 1;
        setNextQuestion();
        isShowingQuestion = true;
        document.getElementById("yes").style.opacity = 0;
        document.getElementById("no").style.opacity = 0;
        document.getElementById("add").style.opacity = 0;
        document.getElementById("bookmark").style.opacity = 0;
        if(!iniciatedByButton){
            localStorage.setItem("totalCorrect",Number(localStorage.getItem("totalCorrect")) + 1)
        }
    }

    setDisplayQuestionNumber();
}
function checkIfBookmarked(){

}

function saveCard(){
    if(!saved){
        saved = true;
        document.getElementById("bookmark").style.opacity = 1;

        if(localStorage.getItem("bookmarked") != null){
            let bookmarks = JSON.parse(localStorage.getItem("bookmarked"));
            
            if(!bookmarks.includes(currentQuestionSet[currentQuestion])){
                bookmarks.push(currentQuestionSet[currentQuestion]);
            }

            localStorage.setItem("bookmarked", JSON.stringify(bookmarks));
        } else {
            localStorage.setItem("bookmarked", JSON.stringify([currentQuestionSet[currentQuestion]]));
            console.log("added");
        }
    } else {
        return;
    }
}