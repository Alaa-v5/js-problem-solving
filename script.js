// ==================== Question 1 ====================
// var userName = prompt("Enter your name:");
// var userAge = Number(prompt("Enter your age:"));
// var birthYear = 2026 - userAge;
// console.log("Hello " + userName + "! You are " + userAge + " years old and you were born around " + birthYear);


// ==================== Question 2 ====================
// var egp = Number(prompt("Enter amount in EGP:"));
// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;
// console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");


// ==================== Question 3 ====================
// var num = Number(prompt("Enter a number:"));
// if (num % 2 == 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }


// ==================== Question 4 ====================
// var hour = 14;
// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } else {
//     console.log("Good evening!");
// }


// ==================== Question 5 ====================
// var score1 = Number(prompt("Enter score 1:"));
// var score2 = Number(prompt("Enter score 2:"));
// var score3 = Number(prompt("Enter score 3:"));
// var avg = (score1 + score2 + score3) / 3;
// if (avg >= 50) {
//     console.log("Average: " + avg.toFixed(2) + ", Status: Pass");
// } else {
//     console.log("Average: " + avg.toFixed(2) + ", Status: Fail");
// }


// ==================== Question 6 ====================
// var n1 = Number(prompt("Enter first number:"));
// var n2 = Number(prompt("Enter second number:"));
// var op = prompt("Enter operator (+, -, *, /):");
// switch (op) {
//     case "+":
//         console.log(n1 + " + " + n2 + " = " + (n1 + n2));
//         break;
//     case "-":
//         console.log(n1 + " - " + n2 + " = " + (n1 - n2));
//         break;
//     case "*":
//         console.log(n1 + " * " + n2 + " = " + (n1 * n2));
//         break;
//     case "/":
//         console.log(n1 + " / " + n2 + " = " + (n1 / n2));
//         break;
//     default:
//         console.log("Invalid operator");
// }


// ==================== Question 7 ====================
// var tableNum = Number(prompt("Enter a number:"));
// for (var i = 1; i <= 10; i++) {
//     console.log(tableNum + " x " + i + " = " + (tableNum * i));
// }


// ==================== Question 8 ====================
// var evenLine = "";
// for (var i = 2; i <= 10; i += 2) {
//     evenLine += i + " ";
// }
// console.log(evenLine);


// ==================== Question 9 ====================
// var fact = 1;
// for (var i = 5; i >= 1; i--) {
//     fact = fact * i;
// }
// console.log(fact);


// ==================== Question 10 ====================
// var n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);


// ==================== Question 11 ====================
// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);


// ==================== Question 12 ====================
// var age = Number(prompt("Enter your age:"));
// var ticketInput = prompt("Do you have a ticket? (yes/no)");
// var hasTicket = Boolean(ticketInput == "yes");
// if (age >= 18 || hasTicket) {
//     console.log("Access granted: true");
// } else {
//     console.log("Access granted: false");
// }


// ==================== Question 13 ====================
// var a = Number(prompt("Enter first number:"));
// var b = Number(prompt("Enter second number:"));
// var c = Number(prompt("Enter third number:"));
// if (a >= b) {
//     if (a >= c) {
//         console.log("Largest number is: " + a);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// } else {
//     if (b >= c) {
//         console.log("Largest number is: " + b);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// }


// ==================== Question 14 ====================
// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));
// var regular = 0;
// var overtime = 0;
// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * (rate * 1.5);
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }
// var total = regular + overtime;
// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);


// ==================== Question 15 ====================
// var weight = Number(prompt("Enter weight in kg:"));
// var height = Number(prompt("Enter height in meters:"));
// var bmi = weight / (height * height);
// var category = "";
// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi >= 18.5 && bmi <= 24.9) {
//     category = "Normal weight";
// } else if (bmi >= 25 && bmi <= 29.9) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }
// console.log("BMI: " + bmi.toFixed(2) + " " + category);


// ==================== Question 16 ====================
// var amount = Number(prompt("Enter purchase amount:"));
// var tax = amount * 0.10;
// var discount = 0;
// if (amount > 100) {
//     discount = amount * 0.05;
// }
// var finalPrice = amount + tax - discount;
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);


// ==================== Question 17 ====================
// var currentBalance = 500;
// var operation = Number(prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):"));
// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;
//     case 2:
//         var withdrawAmount = Number(prompt("Enter amount to withdraw:"));
//         currentBalance = currentBalance - withdrawAmount;
//         console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
//         break;
//     case 3:
//         var depositAmount = Number(prompt("Enter amount to deposit:"));
//         currentBalance = currentBalance + depositAmount;
//         console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
//         break;
//     default:
//         console.log("Invalid operation");
// }


// ==================== Question 18 ====================
// var fizzLine = "";
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         fizzLine += "FizzBuzz ";
//     } else if (i % 3 == 0) {
//         fizzLine += "Fizz ";
//     } else if (i % 5 == 0) {
//         fizzLine += "Buzz ";
//     } else {
//         fizzLine += i + " ";
//     }
// }
// console.log(fizzLine);


// ==================== Question 19 ====================
// var rows = Number(prompt("Enter number of rows:"));
// for (var i = 1; i <= rows; i++) {
//     var stars = "";
//     for (var j = 1; j <= i; j++) {
//         stars += "*";
//     }
//     console.log(stars);
// }


// ==================== Question 20 ====================
// var numStr = prompt("Enter a number:");
// var sum = 0;
// for (var i = 0; i < numStr.length; i++) {
//     sum += Number(numStr[i]);
// }
// console.log("Sum of digits: " + sum);