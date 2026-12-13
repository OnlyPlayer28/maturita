var questions = [];
//[[G/L,NazovOtazky],[{question:"",answer:""}]]


function randomInt(min,max){
    return Math.floor(Math.random() * (max-1))+min;
}

async function loadQuestions(params) {
    const response = await fetch("data/questions.json");
    const data = await response.json();
    questions = data;

    localStorage.setItem("questionSet",JSON.stringify(questions));
}

function generateRandomQuestion(numberOfQuestions = 1,questionSet = ""){
    questions = JSON.parse( localStorage.getItem("questionSet"));

    var questionSetToUse = [];
    var selectedSet = null;

    if(questionSet == ""){
        selectedSet = questions[randomInt(0, questions.length)];
    }else{
        questions.forEach(element => {
            if(element[0][1] == questionSet){
                selectedSet= element;

            }

        });
    }
    questionSetToUse = [
        selectedSet[0],
        [...selectedSet[1]]
    ];

    var returnValues = [];

    if(numberOfQuestions > questionSetToUse[1].length){
        numberOfQuestions = questionSetToUse[1].length;
    }

    for (let index = 0; index < numberOfQuestions; index++) {

        const question = questionSetToUse[1][randomInt(0,questionSetToUse[1].length)];
        returnValues.push({question:question.question,answer:question.answer});

        questionSetToUse[1].splice(questionSetToUse[1].indexOf(question),1);
    }

    return returnValues;
}

function generateRandomQuizQuestions(numberOfQuestions = 10){

    var quizQuestions = [];
    var i = 0;

    var generated = [];
    while (!(generated in quizQuestions) && (i < numberOfQuestions)) {
        generated = generateRandomQuestion();
        if(!(generated in quizQuestions) ){
            i+=1;
            quizQuestions.push({question:generated[0].question, answer: generated[0].answer});
        }
    }
    return quizQuestions;
}