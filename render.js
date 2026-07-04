/* This replaces your normal script sometimes.
It handles:
button clicks
UI logic
notes/calculator behavior */

const display = document.getElementById("display") /* Go find the element with id = display so I can control it */
let current = "" /*Because the calculator needs to “remember” inputs like: 7 + 8 * 2 We store it as a string first */

const history = document.getElementById("history")
historyList = []

function addToDisplay (text) {
    
    current += text
    display.textContent = current
}

function totalDisplay () {
    const total = eval(current)
    display.textContent = total
    current = ""
    historyList.unshift(total)
    document.getElementById("history").innerHTML =""
    for (let tt of historyList) {
        const t = document.createElement('li');
        t.textContent = tt;
        history.appendChild(t);

    } 
}

function eraseHistory () {
    historyList = []
    document.getElementById("history").innerHTML=""
}

function removeToDisplay () {
    current = current.slice(0, -1);
    display.textContent = current
}

function addOperator (text) {
    let lastChar = current[current.length -1]
    if ((lastChar != "+") && (lastChar != "-") && (lastChar != "/") && (lastChar != "*")){
        current += text;
        display.textContent = current
    }
}

function addPoint (text) {
    const numbers = current.split(/[+\-*/]/);
    const lastNumber = numbers[numbers.length - 1];
    if (lastNumber.includes (".")) return ; /* if it has a point, we stop */

    current += ".";
    display.textContent = current
    }

