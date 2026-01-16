// Statement Examples

// 1
let year = 2025;

if (year != 2025) {
    console.log("The year is not 2025.");
}else {
    console.log("The year is 2025.");
}

// 2
let condition = (year === 2025);

if (condition) {
    console.log("Condition is true.");
} else {
    console.log("Condition is false.");
}


// 3
let num = 10;
let result = (num > 0) ? "Positive" : "Negative";

console.log(result);


// 4
let score = 85;

let letterGrade = (score >= 90) ? "A" :
                  (score >= 80) ? "B" :
                  (score >= 70) ? "C" :
                  (score >= 60) ? "D" : "F";

console.log("Letter Grade: " + letterGrade);



// Loop Examples

// 1
let height = 8;

loop: for (let i = 0; i < height; i++) {
    console.log(" ".repeat(height - i - 1) + "#".repeat(i * 2 + 1));
    if (i === height - 2) {
        break loop;
    }
}

