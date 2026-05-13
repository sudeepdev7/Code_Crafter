const options = [{
    checkboxId: 'htmlCheckbox',
    buttonId: 'htmlButton'
}, {
    checkboxId: 'cssCheckbox',
    buttonId: 'cssButton'
}, {
    checkboxId: 'jsCheckbox',
    buttonId: 'jsButton'
}];

function handleCheckboxChange(selectedId) {
    options.forEach(option => {
        const checkbox = document.getElementById(option.checkboxId);
        const button = document.getElementById(option.buttonId);


        if (option.checkboxId === selectedId && checkbox.checked) {
            button.disabled = false;
            button.classList.remove('disabled');
            button.classList.add('enabled');
        } else {
            checkbox.checked = false;
            button.disabled = true;
            button.classList.remove('enabled');
            button.classList.add('disabled');
        }
    });
}


options.forEach(option => {
    document.getElementById(option.checkboxId).addEventListener('change', function() {
        handleCheckboxChange(option.checkboxId);
    });
});


function html() {

    let count = 0
    let x = (document.getElementsByClassName("form-group"))
    Array.from(x).forEach((y) => {
        count += (y.getElementsByTagName("input")[0].value != '')
    })
    let lendom = Array.from(x).length
    if (count != lendom)
        return
    let questionNumber = prompt("Enter Number of Question For Quiz")
    alert("Starting HTML Quiz");
    alert("Select the correct number that matches the option");
    const questions = [
        { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"], answer: 1 },
        { question: "Who is making the Web standards?", options: ["Mozilla", "Microsoft", "The World Wide Web Consortium"], answer: 3 },
        { question: "Choose the correct HTML element for the largest heading:", options: ["<h1>", "<head>", "<heading>"], answer: 1 },
        { question: "What is the correct HTML element for inserting a line break?", options: ["<br>", "<break>", "<lb>"], answer: 1 },
        { question: "What is the correct HTML for adding a background color?", options: ["<body style='background-color:yellow;'>", "<body bg='yellow'>", "<background>yellow</background>"], answer: 1 },
        { question: "Choose the correct HTML element to define emphasized text", options: ["<italic>", "<i>", "<em>"], answer: 3 },
        { question: "Which character is used to indicate an end tag?", options: ["*", "<", "/"], answer: 3 },
        { question: "How can you make a numbered list?", options: ["<dl>", "<ol>", "<ul>"], answer: 2 },
        { question: "How can you make a bulleted list?", options: ["<dl>", "<ol>", "<ul>"], answer: 3 },
        { question: "What is the correct HTML for creating a hyperlink?", options: ["<a href='http://www.example.com'>Example</a>", "<a>http://www.example.com</a>", "<link href='http://www.example.com'>Example</link>"], answer: 1 },
        { question: "Which HTML attribute is used to define inline styles?", options: ["class", "style", "font"], answer: 2 },
        { question: "Which HTML element is used to specify a footer for a document or section?", options: ["<bottom>", "<footer>", "<section>"], answer: 2 },
        { question: "What is the correct HTML for creating a checkbox?", options: ["<input type='check'>", "<checkbox>", "<input type='checkbox'>"], answer: 3 },
        { question: "What is the correct HTML for making a text area?", options: ["<input type='textarea'>", "<textarea>", "<input type='textbox'>"], answer: 2 },
        { question: "What is the correct HTML for inserting an image?", options: ["<img src='image.gif' alt='MyImage'>", "<img alt='MyImage'>image.gif</img>", "<image src='image.gif' alt='MyImage'>"], answer: 1 },
        { question: "Which HTML element is used to specify a header for a document or section?", options: ["<header>", "<head>", "<top>"], answer: 1 },
        { question: "Which HTML element defines navigation links?", options: ["<navigate>", "<nav>", "<navigation>"], answer: 2 },
        { question: "How can you open a link in a new tab/browser window?", options: ["<a href='url' target='_blank'>", "<a href='url' new>", "<a href='url' target='new'>"], answer: 1 },
        { question: "Which attribute is used to specify that an input field must be filled out?", options: ["placeholder", "required", "validate"], answer: 2 },
        { question: "Which HTML element is used to play audio files?", options: ["<audio>", "<sound>", "<music>"], answer: 1 }
    ];

    let score = 0;
    let i = 0;
    while (i < questionNumber) {
        const userAnswer = prompt(questions[i].question + "\n" + questions[i].options.join("\n"));
        if (userAnswer == null)
            break
        else if (userAnswer == questions[i].answer) {
            score++
        }
        i++
    }
    alert(`You got ${score} out of ${questionNumber} correct!`);
}

function css() {
    let count = 0
    let x = (document.getElementsByClassName("form-group"))
    Array.from(x).forEach((y) => {
        count += (y.getElementsByTagName("input")[0].value != '')
    })
    let lendom = Array.from(x).length
    if (count != lendom)
        return
    console.log(count)
    let questionNumber = prompt("Enter Number of Question For Quiz")
    alert("Starting CSS Quiz");
    alert("Select the correct number that matches the option");

    const questions = [
        { question: "What does CSS stand for?", options: ["1. Cascading Style Sheets", "2. Computer Style Sheets", "3. Creative Style Sheets"], answer: "1" },
        { question: "Where in an HTML document is the correct place to refer to an external style sheet?", options: ["1. At the end of the document", "2. In the <head> section", "3. In the <body> section"], answer: "2" },
        { question: "Which HTML tag is used to define an internal style sheet?", options: ["1. <style>", "2. <css>", "3. <script>"], answer: "1" },
        { question: "Which HTML attribute is used to define inline styles?", options: ["1. class", "2. styles", "3. style"], answer: "3" },
        { question: "Which is the correct CSS syntax?", options: ["1. body:color=black;", "2. {body;color:black;}", "3. body {color: black;}"], answer: "3" },
        { question: "How do you insert a comment in a CSS file?", options: ["1. /* this is a comment */", "2. // this is a comment", "3. ' this is a comment"], answer: "1" },
        { question: "Which property is used to change the background color?", options: ["1. bgcolor", "2. color", "3. background-color"], answer: "3" },
        { question: "How do you add a background color for all <h1> elements?", options: ["1. h1 {background-color:#FFFFFF;}", "2. all.h1 {background-color:#FFFFFF;}", "3. h1.all {background-color:#FFFFFF;}"], answer: "1" },
        { question: "Which CSS property is used to change the text color of an element?", options: ["1. fgcolor", "2. text-color", "3. color"], answer: "3" },
        { question: "Which CSS property controls the text size?", options: ["1. font-style", "2. text-size", "3. font-size"], answer: "3" },
        { question: "What is the correct CSS syntax to make all <p> elements bold?", options: ["1. p {font-weight:bold;}", "2. <p style='text:bold;'>", "3. <p style='font-size:bold;'>"], answer: "1" },
        { question: "How do you display hyperlinks without an underline?", options: ["1. a {text-decoration:none;}", "2. a {underline:none;}", "3. a {decoration:no-underline;}"], answer: "1" },
        { question: "Which property is used to change the font of an element?", options: ["1. font-family", "2. font-weight", "3. font-style"], answer: "1" },
        { question: "How do you make each word in a text start with a capital letter?", options: ["1. text-style:capitalize", "2. transform:capitalize", "3. text-transform:capitalize"], answer: "3" },
        { question: "Which property is used to change the left margin of an element?", options: ["1. margin-left", "2. padding-left", "3. indent"], answer: "1" },
        { question: "When using the padding property, are you allowed to use negative values?", options: ["1. Yes", "2. No"], answer: "2" },
        { question: "How do you make a list that lists its items with squares?", options: ["1. list-style-type: square;", "2. list: square;", "3. list-type: square;"], answer: "1" },
        { question: "How do you select an element with id 'demo'?", options: ["1. #demo", "2. .demo", "3. demo"], answer: "1" },
        { question: "How do you select elements with class name 'test'?", options: ["1. .test", "2. #test", "3. *test"], answer: "1" },
        { question: "How do you group selectors?", options: ["1. Separate each selector with a comma", "2. Separate each selector with a space", "3. Separate each selector with a plus sign"], answer: "1" }
    ];

    let score = 0;
    let i = 0;
    while (i < questionNumber) {
        const userAnswer = prompt(questions[i].question + "\n" + questions[i].options.join("\n"));
        console.log(userAnswer)
        if (userAnswer == null)
            break
        else if (userAnswer == questions[i].answer) {
            score++
        }
        i++
    }
    alert(`You got ${score} out of ${questionNumber} correct!`);

}

function js() {
    let count = 0
    let x = (document.getElementsByClassName("form-group"))
    Array.from(x).forEach((y) => {
        count += (y.getElementsByTagName("input")[0].value != '')
    })
    let lendom = Array.from(x).length
    if (count != lendom)
        return
    console.log(count)
    let questionNumber = prompt("Enter Number of Question For Quiz")
    alert("Starting JavaScript Quiz");
    alert("Select the correct number that matches the option");
    const questions = [
        { question: "Which company developed JavaScript?", options: ["1. Microsoft", "2. Netscape", "3. Google"], answer: 2 },
        { question: "Which symbol is used for comments in JavaScript?", options: ["1. //", "2. /* */", "3. <!-- -->"], answer: 1 },
        { question: "What is the correct syntax for referring to an external script called 'xxx.js'?", options: ["1. <script src='xxx.js'>", "2. <script href='xxx.js'>", "3. <script name='xxx.js'>"], answer: 1 },
        { question: "How do you create a function in JavaScript?", options: ["1. function:myFunction()", "2. function myFunction()", "3. function = myFunction()"], answer: 2 },
        { question: "How do you call a function named 'myFunction'?", options: ["1. call myFunction()", "2. call function myFunction()", "3. myFunction()"], answer: 3 },
        { question: "How to write an IF statement in JavaScript?", options: ["1. if i = 5 then", "2. if i == 5 then", "3. if (i == 5)"], answer: 3 },
        { question: "How does a WHILE loop start?", options: ["1. while i = 1 to 10", "2. while (i <= 10)", "3. while (i <= 10; i++)"], answer: 2 },
        { question: "How does a FOR loop start?", options: ["1. for (i = 0; i <= 5; i++)", "2. for (i <= 5; i++)", "3. for i = 1 to 5"], answer: 1 },
        { question: "How can you add a comment in a JavaScript?", options: ["1. 'This is a comment", "2. // This is a comment", "3. <!-- This is a comment -->"], answer: 2 },
        { question: "What is the correct way to write a JavaScript array?", options: ["1. var colors = ['red', 'green', 'blue']", "2. var colors = (1:'red', 2:'green', 3:'blue')", "3. var colors = 'red', 'green', 'blue'"], answer: 1 },
        { question: "How do you round the number 7.25, to the nearest integer?", options: ["1. Math.round(7.25)", "2. round(7.25)", "3. Math.rnd(7.25)"], answer: 1 },
        { question: "How do you find the number with the highest value of x and y?", options: ["1. Math.ceil(x, y)", "2. Math.max(x, y)", "3. ceil(x, y)"], answer: 2 },
        { question: "What is the correct JavaScript syntax for opening a new window called 'w2'?", options: ["1. w2 = window.new('http://www.example.com');", "2. w2 = window.open('http://www.example.com');", "3. w2 = window.create('http://www.example.com');"], answer: 2 },
        { question: "JavaScript is the same as Java.", options: ["1. True", "2. False"], answer: 2 },
        { question: "How can you detect the client's browser name?", options: ["1. browser.name", "2. client.navName", "3. navigator.appName"], answer: 3 },
        { question: "Which event occurs when the user clicks on an HTML element?", options: ["1. onchange", "2. onclick", "3. onmouseclick"], answer: 2 },
        { question: "How do you declare a JavaScript variable?", options: ["1. var carName;", "2. variable carName;", "3. v carName;"], answer: 1 },
        { question: "Which operator is used to assign a value to a variable?", options: ["1. *", "2. =", "3. -"], answer: 2 },
        { question: "What will the following code return: Boolean(10 > 9)", options: ["1. NaN", "2. False", "3. True"], answer: 3 },
        { question: "Is JavaScript case-sensitive?", options: ["1. No", "2. Yes"], answer: 2 }
    ];
    let score = 0;
    let i = 0;
    while (i < questionNumber) {
        const userAnswer = prompt(questions[i].question + "\n" + questions[i].options.join("\n"));
        console.log(userAnswer)
        if (userAnswer == null)
            break
        else if (userAnswer == questions[i].answer) {
            score++
        }
        i++
    }
    alert(`You got ${score} out of ${questionNumber} correct!`);
}