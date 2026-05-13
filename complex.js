function countVowelsAndConsonants() {
    const str = prompt("Please enter your name:");
    if (str === null || str === "") {
        document.getElementById('result').innerText = "No input provided.";
        return;
    }
    const vowels = 'aeiouAEIOU';
    let vowelCount = 0;
    let consonantCount = 0;
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        if (vowels.includes(char)) {
            vowelCount++;
        } else if (char.toLowerCase() !== char.toUpperCase()) {
            consonantCount++;
        }
    }
    document.getElementById('result').innerText = `${str} contains: vowel=${vowelCount} and consonant=${consonantCount}`;
}

function factorial() {
    var n = prompt("Enter a Number to Find Factorial");
    if (n === null || n === "") {
        document.getElementById('result').innerText = "No input provided.";
        return;
    }
    var f = 1;
    for (var i = 1; i <= n; i++) {
        f = f * i;
    }
    document.getElementById("result").innerText = "Factorial of " + n + " is " + f;
}

function arm() {
    var n = prompt("Enter a Number");
    if (n === null || n === "") {
        document.getElementById('result').innerText = "No input provided.";
        return;
    }
    var a = n;
    var sum = 0;
    while (n != 0) {
        var r = n % 10;
        sum += r * r * r;
        n = parseInt(n / 10);
    }
    if (sum == a) {
        document.getElementById("result").innerText = a + " is a Armstrong Number";
    } else {
        document.getElementById("result").innerText = a + " is Not a Armstrong Number";
    }
}

function result1() {
    var sub = prompt("Enter Subject Name");
    var o = prompt("Enter obtained Marks");
    var n = prompt("Enter the Pass Mark");
    if (n, sub, o === null || n, sub, o === "") {
        document.getElementById('result').innerText = "No input provided.";
        return;
    }
    if (o >= n) {
        document.getElementById("result").innerText = "You are Pass in " + sub + " with " + o + " Mark(s)";
    } else {
        document.getElementById("result").innerText = "You are Fail in " + sub + " with " + o + " Mark(s)";
    }
}

function rev() {
    var n = prompt("Enter a Number");
    if (n === null || n === "") {
        document.getElementById('result').innerText = "No input provided.";
        return;
    }
    var a = n;
    var sum = 0;
    while (n != 0) {
        var r = n % 10;
        sum = sum * 10 + r;
        n = parseInt(n / 10);
    }
    document.getElementById("result").innerText = "The Reverse of the Number " + a + " is " + sum;
}

function prime() {
    var n = prompt("Enter a Number");
    if (n === null || n === "") {
        document.getElementById('result').innerText = "No input provided.";
        return;
    }
    if (n == 1) {
        document.getElementById('result').innerText = "1 is neither Prime Number nor Composite Number";
    }
    var a = n;
    var c = 0;
    for (var i = 1; i <=
        n; i++) { var r = n % i; if (r == 0) { c++; } }
    if (c == 2) {
        document.getElementById("result").innerText = a + " is a Prime Number";

    } else if (c != 2 && c != 1) {
        document.getElementById("result").innerText = a + " is a Composite Number";

    }
}