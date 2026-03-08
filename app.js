// Answer No : 01
var firstName = prompt("Enter your first name");

var lastName = prompt("Enter your last name");

var fullName = firstName + " " + lastName;

alert("Hello " + fullName + "! Welcome.");


// Answer No : 02

var mobilephoneModel = prompt("Enter your favorite mobile phone model");

var length = mobilephoneModel.length;

alert("Your favorite mobile phone model is: " + mobilephoneModel);
alert("Length of string: " + length);


// Answer No : 03

var word = "Pakistani";

var index = word.indexOf("n");

alert("String: " + word);
alert("Index of 'n': " + index);


// Answer No : 04

var word = "Hello World";

var lastIndex = word.lastIndexOf("l");

alert("String: " + word);
alert("Last index of 'l': " + lastIndex);


// Answer No : 05

 var word = "Pakistani";
    var result = word.charAt(3);

    document.write("Character at index 3 is: " + result);


    // Answer No : 06

  var firstName = prompt("Enter your first name:");
    var lastName = prompt("Enter your last name:");

    var fullName = firstName.concat(" ", lastName);

    document.write("Hello " + fullName + "! Welcome.");

    // Answer No : 07

    var word = "Hyderabad";
    var result = word.replace("Hyder", "Islam");

    document.write("After replacement: " + result);


    // Answer No : 08

var message = "Ali and Sami are best friends. They play cricket and football together.";

    var result = message.replaceAll("and", "&");

    document.write(result);


    // Answer No : 09

       var str = "472";
    var num = Number(str);

    document.write("Value: " + str + "<br>");
    document.write("Type: " + typeof str + "<br><br>");

    document.write("Value: " + num + "<br>");
    document.write("Type: " + typeof num);


    // Answer No : 10

        var userInput = prompt("Enter any text:");
    var result = userInput.toUpperCase();

    document.write("User Input in Capital Letters: " + result);
    

        // Answer No : 11

    var userInput = prompt("Enter a sentence:");

var words = userInput.toLowerCase().split(" ");

for (var i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
}

var titleCase = words.join(" ");

document.write("Title Case: " + titleCase);


    // Answer No : 12

var num = 35.36;
var numStr = num.toString();   // convert number to string
var result = numStr.replace(".", "");  // remove dot

document.write(result);


    // Answer No : 13

    var username = prompt("Enter your username:");

var isValid = true;

for (var i = 0; i < username.length; i++) {
    var code = username.charCodeAt(i);

    if (code === 33 || code === 44 || code === 46 || code === 64) {
        isValid = false;
        break;
    }
}

if (isValid) {
    document.write("Valid Username: " + username);
} else {
    alert("Please enter a valid username (No special symbols like @ . , !)");
}


    // Answer No : 14

    var A = ["cake", "apple pie", "cookie", "chips", "patties"];

var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

var found = false;

for (var i = 0; i < A.length; i++) {

    if (userInput.toLowerCase() === A[i].toLowerCase()) {
        found = true;
        document.write(userInput + " is available at index " + i + " in our bakery.");
        break;
    }

}

if (!found) {
    document.write("We are sorry. " + userInput + " is not available in our bakery.");
}


    // Answer No : 15

    var password = prompt("Enter your password:");

var hasLetter = false;
var hasNumber = false;

if (password.length < 6) {
    alert("Password must be at least 6 characters long");
}
else if (password.charCodeAt(0) >= 48 && password.charCodeAt(0) <= 57) {
    alert("Password should not start with a number");
}
else {

    for (var i = 0; i < password.length; i++) {
        var code = password.charCodeAt(i);

        if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
            hasLetter = true;
        }

        if (code >= 48 && code <= 57) {
            hasNumber = true;
        }
    }

    if (hasLetter && hasNumber) {
        document.write("Valid Password");
    } 
    else {
        alert("Password must contain both alphabets and numbers");
    }
}


    // Answer No : 16

    var university = "University of Karachi";

var arr = university.split("");

for (var i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}


    // Answer No : 17

    var userInput = prompt("Enter a word:");

var lastChar = userInput.charAt(userInput.length - 1);

document.write("User Input: " + userInput + "<br>");
document.write("Last Character: " + lastChar);

    // Answer No : 18


var str = "The quick brown fox jumps over the lazy dog";
var count = 0;

var words = str.toLowerCase().split(" ");

for (var i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}

document.write("String: " + str + "<br>");
document.write("Number of occurrences of 'the': " + count);
