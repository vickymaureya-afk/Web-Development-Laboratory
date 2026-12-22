function getNumbers() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    if (a === "" || b === "") {
        document.getElementById("result").innerHTML =
            "Please enter both numbers";
        return null;
    }

    return [Number(a), Number(b)];
}

function addition() {
    let n = getNumbers();
    if (n !== null) {
        document.getElementById("result").innerHTML =
            "Result: " + (n[0] + n[1]);
    }
}

function subtraction() {
    let n = getNumbers();
    if (n !== null) {
        document.getElementById("result").innerHTML =
            "Result: " + (n[0] - n[1]);
    }
}

function multiplication() {
    let n = getNumbers();
    if (n !== null) {
        document.getElementById("result").innerHTML =
            "Result: " + (n[0] * n[1]);
    }
}

function division() {
    let n = getNumbers();

    if (n !== null) {
        if (n[1] === 0) {
            document.getElementById("result").innerHTML =
                "Cannot divide by zero";
        } else {
            document.getElementById("result").innerHTML =
                "Result: " + (n[0] / n[1]);
        }
    }
}

// Button click events
document.getElementById("add").addEventListener("click", addition);
document.getElementById("sub").addEventListener("click", subtraction);
document.getElementById("mul").addEventListener("click", multiplication);
document.getElementById("div").addEventListener("click", division);