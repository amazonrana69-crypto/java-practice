// var city = "Karachi";
// var tocity = "lahore";
// var lowercity = prompt ("Enter your city name:");

// if (lowercity === city) {
//     alert("Welcome to city of lights");
// }
//    else if (lowercity === tocity) {
//     alert("Welcome to city of gardens");
// }else {
//     alert("Welcome to " + lowercity);
// }




// var mygender = "male";
// var gender = "female";
// var usergender = prompt("Enter your gender:");

// if (usergender === mygender) {
//     alert("Good Morning Sir");
// }else if (usergender === gender) {
//     alert("Good Morning Ma'am");
// }else {
//     alert("Good Morning");
// }





// var color1 = "red";
// var color2 = "yellow";
// var color3 = "green";
// var usercolor = prompt("Enter traffic signal color:");{
//     if (usercolor === color1) {
//         alert("Must Stop");
//     }    else if (usercolor === color2) {
//         alert("Ready to move");
//     }else if (usercolor === color3) {
//         alert("Move now");
//     }
// }






// var fuel = 0.25;
// var userfuel = +prompt("Enter remaining fuel in car (in litres):");{
//     if (userfuel <= fuel) {
//         alert("Please refill the fuel in your car");
//     }   else if (userfuel > fuel) {
//         alert("You have enough fuel");
//     } 
// }


// var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// } 





// var totalMarks = 300;
// var userMarks = +prompt("Enter your obtained marks");
// var percentage = (userMarks / totalMarks) * 100;
// alert("Your percentage is: " + percentage + "%");
// if(percentage >= 80){
//     alert("Grade: A1\nRemarks: Excellent");
// }else if(percentage >= 70){
//     alert("Grade: A\nRemarks: Good");
// }else
//     alert("Grade: B\nRemarks: You need to improve");


// var secretNumber = 7;
// var userGuess = +prompt("Guess the secret number (between 1 and 10):");{
//     if (userGuess === secretNumber) {
//         alert("Bingo! Correct answer");
//     } else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
//         alert("Close enough to the correct answer");
//     }
// }





// var userNumber = +prompt("Enter a number to check if it is divisible by 3:");
//     if (userNumber % 3 === 0) {
//         alert(userNumber + " is divisible by 3");
//     } else {
//         alert(userNumber + " is not divisible by 3");
//     }



// var userNumber = +prompt("Enter a number to check if it is even or odd:");
//     if (userNumber % 2 === 0) {
//         alert(userNumber + " is an even number");
//     } else {
//         alert(userNumber + " is an odd number");
//     }



// var userTemperature = +prompt("Enter the temperature:");
//     if (userTemperature > 40) {
//         alert("It is too hot outside.");
//     } else if (userTemperature > 30) {
//         alert("The weather today is normal.");
//     } else if (userTemperature > 20) {
//         alert("Today's weather is cool.");
//     } else if (userTemperature > 10) {
//         alert("OMG! Today's weather is so cool.");
//     }



var character1 = 123;
var character2 = 289;
var result = character1 + character2;
var userGuess = +prompt("Guess the result of " + character1 + " + " + character2 + ":");{
    if (userGuess === result) {
        alert("Correct! You guessed the right answer.");
    } else {
        alert("Incorrect. The correct answer is " + result + ".");
    }
}





