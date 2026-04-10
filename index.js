// document.getElementById("count-el").innerText = 5;

// function addNumbers(a, b) {
//   return a + b;
// }
// const result = addNumbers(5, 3);
// console.log(result);

// function sayHello(name) {
//   console.log("Hello," + name + "!");
// }
// sayHello("Mary");
// sayHello("Uche");

// let myAge = 17;
// if (myAge > 18) {
//   console.log("You are an adult");
// } else {
//   console.log("You are still a pikin!");
// }

// let a = 5;
// let b = 10;
// console.log(a + b);
// console.log(a ** b);

// let age = 18;
// age--;
// console.log(age);

// let x = 5;
// console.log(x != 9);

// let language = "French";
// if (language === "Spanish") {
//   console.log("Bien viendo!");
// } else if (language === "German") {
//   console.log("Moin! Servus! Moin!");
// } else if (language === "English") {
//   console.log("Welcome!");
// } else {
//   console.log("We do not provide" + language);
// }

// CHALLENGE:
// // let counter = 0;
// // while (counter < 10) {
// //   console.log(counter);
// //   counter++;

// // for (let i = 0; i < hobbies.length; i++) {
// //   console.log(hobbies);
// // }

// let count = 0

// console.log(count)

// let myAge = 27 + 5

// console.log(myAge)

// let firstBatch = 1;
// let secondBatch = 2;

// let count = firstBatch + secondBatch;
// console.log(count);

// let myAge = 5;
// let humanDogRatio = 10;

// let myDogAge = myAge * humanDogRatio;
// console.log(myDogAge);

// let bonusPoints = 50;
// bonusPoints = bonusPoints + 50;
// console.log(bonusPoints);

// bonusPoints = bonusPoints - 75;
// console.log(bonusPoints);

// bonusPoints = bonusPoints + 45;
// console.log(bonusPoints);

// function increment() {
//   console.log("The button was clicked");
// }

// // CHALLENGE

// Setting up the the race 🏎 🏎 🏎

function countdown() {
  console.log(5);
  console.log(4);
  console.log(3);
  console.log(2);
  console.log(1);
}

countdown();

// GO! 🏁
// Players are running the race 🏎 💨
// Race is finished! 🍾

// Get ready for a new race 🏎 🏎 🏎

// console.log(5);
// console.log(4);
// console.log(3);
// console.log(2);
// console.log(1);

// TO AVOID REPETITION, WE CREATE A FUNCTON

let lap1 = 34;
let lap2 = 33;
let lap3 = 36;

// CHALLENGE
// Create a function that logs out the sum of all the lap times

function totalScores() {
  console.log(lap1 + lap2 + lap3);
}

totalScores();

// CHALLENGE
// Create a function that increments the lapsCompleted variable with one
// Run it three times

let lapsCompleted = 0;
function incrementLap() {
  lapsCompleted = lapsCompleted + 1;
}

incrementLap();
incrementLap();
incrementLap();

console.log(lapsCompleted);

// MAIN CHALLENGE:
// intialize the count as 0
// listen for clicks on the increment button
// increment the count variable when the button is clicked
// change the count-el in the HTML to reflect the new count

//SUB CHALLENGE 1: Creating a save feature
// 1. Grab the save-el paragrah and store it in a variable called saveEl

let saveEl = document.getElementById("save-el");
let count = 0;
let countEl = document.getElementById("count-el");
// We can store the document,getElement in countEl before using it

console.log(saveEl);

function increment() {
  console.log("The button was clicked");
  count = count + 1;
  // A shorter method will be: count += 1;
  countEl.textContent = count;
}

increment();

// CHALLENGE
// 1. Create a function, save(), which logs out the count when it's called
// 2. Create a SAVE button.
//   Set the id to "save-btn" and call the save() function when it's clicked

//SUB CHALLENGE 2: Creating a save feature
// 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
// 3. Render the variable in the saveEl using innerText
// NB: Make sure to not delete the existing content of the paragraph

function save() {
  // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
  let countStr = count + " - ";
  // 3. Render the variable in the saveEl using innerText. We use the + sign to make sure not to delete the "previous entries"
  saveEl.textContent += countStr;
  // want the count value to be set back to 0
  countEl.textContent = 0;
  count = 0;

  console.log(count);
}
save();

// function increment() {
//   count += 1;
//   countEl.innerText = count;
// }

// function save() {
//   // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
//   // 3. Render the variable in the saveEl using innerText
//   // NB: Make sure to not delete the existing content of the paragraph
//   console.log(count);
// }

// CHALLENGE:
let username = "Mary";

// Create a variable, message, that stores the string: "You have tHree new notifications"

let message = "You have 3 new notifications";
// console.log(username + "," + message + "!");

// Create a variable, messageToUser, that contains the message we have logged
let messageToUser = message + "," + username + "!";

console.log(messageToUser);

// CHALLENGE:
// Create two variables, name and greeting. The name variable should store your name,
// and the greeting should store e.g. "Hi, my name is "

// Create a third variable, myGreeting, that contatenates the two strings
// Log myGreeting to the console

// const name = "Chioma";
// let greeting = "Hi, my name is";
// let myGreeting = greeting + " " + name;
// console.log(myGreeting);

// CHALLENGE:
console.log(4 + 5);
// (Ans: 9)
console.log("2" + "4");
// (Ans: 24)
console.log("5" + 1);
// (Ans: 51)
console.log(100 + "100");
// (Ans: 100100)

// CHALLENGE:
// Grab the welcome-el paragraph and store it in a variable called welcomeEl

// Create two variables (name & greeting) that contains your name
// and the greeting we want to render on the page

// Render the welcome message using welcomeEl.innerText

let welcomeEl = document.getElementById("welcome-el");
let name = "Mary!";
let greeting = "Welcome back";

welcomeEl.innerText = greeting + "," + name;

// Add an emoji to the end! 👋
// WRITE YOUR CODE BELOW HERE
// HINT: count = count + 1

welcomeEl.innerText = welcomeEl.innerText + "👋";

// shorter version of writing it
// welcomeEl.innerText += "👋";
