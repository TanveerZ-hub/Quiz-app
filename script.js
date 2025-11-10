const questions = [{
    'que': 'What is my nickname ?',
    'a': 'Shani',
    'b': 'Sherry',
    'c': 'jd',
    'd': 'Bullah',
    'correct' : 'b'
    },
    {
    'que': 'What is my date of birth ?',
    'a': '17-05-2001',
    'b': '01-07-1999',
    'c': '05-02-2007',
    'd': '01-01-2008',
    'correct' : 'c'
    },
    {
    'que': 'My fav artist ?',
    'a': 'Hassan raheem ',
    'b': 'Talha anjum',
    'c': 'Asim azhar',
    'd': 'Faris shafi',
    'correct' : 'b'
    },
    {
    'que': 'My fav netflix season ?',
    'a': 'Money heist',
    'b': 'Narcos',
    'c': 'Alice in borderland',
    'd': 'Loki',
    'correct' : 'a'
    },
    {
    'que': 'My dream car ?',
    'a': 'Mehran (Boss)',
    'b': 'Porsche taycan',
    'c': 'Tesla model Y',
    'd': 'BMW M5',
    'correct' : 'd'
    }

]



let index = 0 ; 
let total = questions.length; 
let right = 0 ;
    wrong = 0 ; 
const quebox = document.getElementById("quesbox")
const optionsInput = document.querySelectorAll(".options")
// reset()
const loadQuestion = () => {
    if (index === total) {
        return endQuiz();         
    }
    reset()
    const data = questions[index] ;
    console.log(data)
    quebox.innerText = `${index + 1}) ${data.que}`;
    optionsInput[0].nextElementSibling.innerText = data.a;
    optionsInput[1].nextElementSibling.innerText = data.b;
    optionsInput[2].nextElementSibling.innerText = data.c;
    optionsInput[3].nextElementSibling.innerText = data.d;
}
const submitQuiz = () => {
    const ans = getAnswer()
    if(!ans){
        alert("plaese select an option before hitting submit !");
        return;
    }
    
    const data = questions[index] ;
    if (ans === data.correct) {
        right++; 
    }
    else{
        wrong++;
    }
    index++;
    
    loadQuestion();
    return;

}
const getAnswer = () => {
    let answer;
     optionsInput.forEach((input) => {
        
        if(input.checked){
            answer = input.value;
        }
    })
    return answer ; 
}

const reset = () => {
    optionsInput.forEach(
        (input) =>{
            input.checked = false ; 
        }
)
}

const endQuiz = () => {
    document.getElementById("container").innerHTML = `
    <h2> Thanks for playing this Quiz</h2>
    <h2>Your Score is ${right} / ${total} </h2>`
}



console.log(loadQuestion())
