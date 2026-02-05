var city = "Karachi";
var tocity = "lahore";
var lowercity = prompt ("Enter your city name:");

if (lowercity === city) {
    alert("Welcome to city of lights");
}
   else if (lowercity === tocity) {
    alert("Welcome to city of gardens");
}else {
    alert("Welcome to " + lowercity);
}




var mygender = "male";
var gender = "female";
var usergender = prompt("Enter your gender:");

if (usergender === mygender) {
    alert("Good Morning Sir");
}else if (usergender === gender) {
    alert("Good Morning Ma'am");
}else {
    alert("Good Morning");
}





var color1 = "red";
var color2 = "yellow";
var color3 = "green";
var usercolor = prompt("Enter traffic signal color:");{
    if (usercolor === color1) {
        alert("Must Stop");
    }    else if (usercolor === color2) {
        alert("Ready to move");
    }else if (usercolor === color3) {
        alert("Move now");
    }
}






var fuel = 0.25;
var userfuel = +prompt("Enter remaining fuel in car (in litres):");{
    if (userfuel <= fuel) {
        alert("Please refill the fuel in your car");
    }   else if (userfuel > fuel) {
        alert("You have enough fuel");
    } 
}


var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
} 





var totalMarks = 300;
var userMarks = +prompt("Enter your obtained marks");
var percentage = (userMarks / totalMarks) * 100;
alert("Your percentage is: " + percentage + "%");
if(percentage >= 80){
    alert("Grade: A1\nRemarks: Excellent");
}else if(percentage >= 70){
    alert("Grade: A\nRemarks: Good");
}else
    alert("Grade: B\nRemarks: You need to improve");


var secretNumber = 7;
var userGuess = +prompt("Guess the secret number (between 1 and 10):");{
    if (userGuess === secretNumber) {
        alert("Bingo! Correct answer");
    } else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
        alert("Close enough to the correct answer");
    }
}





var userNumber = +prompt("Enter a number to check if it is divisible by 3:");
    if (userNumber % 3 === 0) {
        alert(userNumber + " is divisible by 3");
    } else {
        alert(userNumber + " is not divisible by 3");
    }



var userNumber = +prompt("Enter a number to check if it is even or odd:");
    if (userNumber % 2 === 0) {
        alert(userNumber + " is an even number");
    } else {
        alert(userNumber + " is an odd number");
    }



var userTemperature = +prompt("Enter the temperature:");
    if (userTemperature > 40) {
        alert("It is too hot outside.");
    } else if (userTemperature > 30) {
        alert("The weather today is normal.");
    } else if (userTemperature > 20) {
        alert("Today's weather is cool.");
    } else if (userTemperature > 10) {
        alert("OMG! Today's weather is so cool.");
    }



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



var hour = 19;
if (hour < 18) {
    alert("Good day");
} else {
    alert("Good evening");
}


var password = "12345";
var userpassword = prompt("Enter your password:");{
    if (userpassword === ""){
        alert("Please enter your password");
    } else if (userpassword === password) {
        alert("Correct! The password you entered matches the original password");
    } else {
        alert("Incorrect password");
    }
}

var time = 1900;
var usertime = +prompt("Enter time in 24-hour format (e.g., 1900 for 7 PM):");{
    if (usertime >= 10 && usertime < 1200) {
        alert("Good morning!");
    } else if (usertime >= 1200 && usertime < 1700) {
        alert("Good afternoon!");
    } else if (usertime >= 1700 && usertime < 2100) {
        alert("Good evening!");
    } else if (usertime >= 2100 && usertime <= 2359) {
        alert("Good night!");
    } else {
        alert("Invalid time format. Please enter time in 24-hour format (e.g., 1900 for 7 PM).");
    }
}


var bill = 250;
var userbill;
do {
    userbill = +prompt("Enter your units");
    if (isNaN(userbill) || userbill <= 0) {
        alert("Please Provide A Valid Number");
    }
} while (isNaN(userbill) || userbill <= 0);

if (userbill <= 99) {
    var charge = 12;
    var totalbill = userbill * charge;
    alert("Your total bill is: " + totalbill);
} else if (userbill >= 100 && userbill < 200) {
    var charge = 20;
    var totalbill = userbill * charge;
    alert("Your total bill is: " + totalbill);
} else {
    var charge = 30;
    var totalbill = userbill * charge;
    alert("Your total bill is: " + totalbill);
}

// comparison operator: == === > < <= >= != !==
// logical operator && || 
let a = 56;
let b = "56";
let age = 19;
if (age > 0 && age < 18) {
    console.log("it is child");
} else {
    console.log("it is adult");
}

(age > 0 && age < 18) ? console.log("it is child") : (age >= 18 && age< 100) ? console.log("It is adult") : console.log("banda fot ho gia hai");



console.log(a!==b);

// var num = "56"
var number = Number("56")
console.log(number);

console.log(typeof number)

console.log(isNaN(50));

// push
let arr = [10, 20, 30, 40, 50];
console.log(arr[3]);
// console.log(arr);

// pop
let arr = [10, 20, 30, 40, 50];
arr.push();
console.log(arr.length);

let nums = [1,2,3];

let result = nums.map(n => n * 5);

console.log(result); // [2,4,6]


let nums = [1,2,3,4];

let even = nums.filter(n => n % 2 == 0);

console.log(even); // [2,4]






