import { select } from "@inquirer/prompts";
import questions from "./questions.js";

// Funtion to start the quiz

async function startQuiz() {
    let score = 0;

    // Add a timer
    let timeLeft = 30;

    const timer = setInterval(() => {
        timeLeft--;

        console.log(`You have ${timeLeft} seconds to complete the quiz!`);

        if (timeLeft === 0) {
            clearInterval(timer);
            console.log("Time is up!");
            process.exit();
        }
    }, 1000);
    
    // View quiz questions sequentially through loops
    for (const question of questions) {
        // Waits for user to pick an answer
        const answer = await select({
            message: question.question,
            choices: question.choices
        });
        // Checks the answer
        if (answer === question.answer) { //If the answer is correct
            console.log("Correct!");
            score++;
        } else { //If the anser is incorrect
            console.log(`Incorrect! The answer was ${question.answer}`);
        };
        
    };


    //Stop the timer and show results
    clearInterval(timer);

    console.log("Game over!");
    console.log(`Your score: ${score}/${questions.length}`);

    //Use of an array method
    const questionNumber = questions.map((question, index) => {
        return index + 1;
    });

    // console.log(questionNumber);


}


// Start the game
startQuiz();
