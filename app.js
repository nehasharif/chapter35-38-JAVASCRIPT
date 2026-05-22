// Problem 1
// function displayDateTime() {
//     let currentDate = new Date();
//     document.writeln(`Current Date and Time: ${currentDate}<br>`);
// }
// displayDateTime();

// Problem 2
// function greetUser (){
//     let firstName = prompt(`Enter your first name`);
//         let lastName = prompt(`Enter your last name`);
//         if(!firstName || !lastName){
//             alert(`Invalid name`);
//         }else{
//             alert(`Welcome ${firstName} ${lastName}`);
//         }

// }
// greetUser ();

// Problem 3
// function add(){
// let num1 = Number(prompt(`Enter one number`));
// let num2 = Number(prompt(`Enter second number`));
// let sum = num1 + num2;
// alert(`${sum}`);
// }
// add();

// Problem 4
// function threearguments (){
//     let ent1 = Number(prompt(`Enter first number`));
//         let ent2 = Number(prompt(`Enter second number`));
//             let ent3 = prompt(`Enter operator like "+" , "-" ,"*" , "/", "%" `);

//             if(ent3 === "+"){
//                 document.writeln(`${ent1 + ent2}`);
//             }else if(ent3 === "-"){
//                 document.writeln(`${ent1 - ent2}`);
//             }else if(ent3 === "*"){
//                 document.writeln(`${ent1 * ent2}`);
//             }else if(ent3 === "/"){
//                 document.writeln(`${ent1 / ent2}`);
//             }else if(ent3 === "%"){
//                 document.writeln(`${ent1 % ent2}`);
//             }else{
//                 alert(`Please Write correct number`);
//             }
// }
// threearguments();

// Problem 5
// function sqaure(num){
// document.writeln(`${num} square is: ${Math.pow(num,2)}<br> `);
// }
// sqaure(5);
// sqaure(2);

// Problem 6
// function factorial(){
//     let num = parseInt(prompt(`Enter a number`));
//     if(!num || num < 0){
//                 document.writeln("Enter a valid non-negative number.<br>");
//                 return;
//     }
//     let result = 1;
//     for(i = 1; i <=num ; i++){
//         result *= i;

//     }
//      document.writeln(`The factorial of ${num} is ${result}.<br>`);
// }
// problem 7
// function DisplayCounting(){
//     let start = Number(prompt("Enter start number"));
//     let end = Number(prompt("Enter end number"));
//     for(let i=start;i <= end;i++){
//         document.writeln(i);
//     }
// }
// DisplayCounting()
// problem 8
        // function calculateHypotenuse(base, perpendicular) {

        //     // Inner Function
        //     function calculateSquare(num) {
        //         return num * num;
        //     }

        //     // Hypotenuse Formula
        //     let hypotenuse = calculateSquare(base) + calculateSquare(perpendicular);

        //     return hypotenuse;
        // }

        // // User se input lena
        // let base = +prompt("Enter Base:");
        // let perpendicular = +prompt("Enter Perpendicular:");

        // // Function call
        // let result = calculateHypotenuse(base, perpendicular);

        // // Output
        // document.write("Hypotenuse² = " + result);

        // Problem 9
// function calculateArea(width, height) {
//     return width * height;
// }

// let area1 = calculateArea(5, 10);
// document.writeln(`Area using values: ${area1}<br>`);

// let width = 7;
// let height = 4;

// let area2 = calculateArea(width, height);
// document.writeln(`Area using variables: ${area2}<br>`);

// Problem 10
// function checkPalindrome(str) {
//     let reverseStr = str.split("").reverse().join("");

//     if (str === reverseStr) {
//         return `${str} is a palindrome`;
//     } else {
//         return `${str} is not a palindrome`;
//     }
// }

// let palindromeResult = checkPalindrome("madam");
// document.writeln(`${palindromeResult}<br>`);
// Problem 11
// functioncapitalizeWords(str) {
//     letwords = str.split(" ");

//     for (leti = 0; i < words.length; i++) {
//         if (words[i]) {
//             words[i] = words[i][0].toUpperCase() + words[i].slice(1);
//         }
//     }

//     return words.join(" ");
// }

// letcapitalizeResult = capitalizeWords("the quick brown fox");
// document.writeln(`${capitalizeResult}<br>`);


// // Problem 12
// functionfindLongestWord(str) {
//     letwords = str.split(" ");
//     letlongestWord = "";

//     for (leti = 0; i < words.length; i++) {
//         if (words[i].length > longestWord.length) {
//             longestWord = words[i];
//         }
//     }

//     return longestWord;
// }

// letlongestWordResult = findLongestWord("Web Development Tutorial");
// document.writeln(`Longest word is: ${longestWordResult}<br>`);


// // Problem 13
// functioncountLetter(str, letter){
//     letcount = 0;

//     for (leti = 0; i < str.length; i++) {
//         if (str[i].toLowerCase() === letter.toLowerCase()) {
//             count++;
//         }
//     }

//     return count;
// }

// letoccurrenceResult = countLetter("JSResourceS.com", "o");
// document.writeln(`Occurrences of letter: ${occurrenceResult}<br>`);


// // Problem 14
// functioncalcCircumference(radius) {
//     letcircumference = 2 * Math.PI * radius;
//     document.writeln(`The circumference is ${circumference}<br>`);
// }

// functioncalcArea(radius) {
//     letarea = Math.PI * radius * radius;
//     document.writeln(`The area is ${area}<br>`);
// }

// calcCircumference(5);
// calcArea(5);