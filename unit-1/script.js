// Task 1: Change Text and Style
let heading = document.getElementById("mainHeading");
heading.innerText = "Welcome to DOM!";

let para = document.getElementById("para");
para.style.color = "green";

// Task 2: Replace Text with Bold HTML

let info = document.getElementById("info");
info.innerHTML = "<strong>This is bold text now!</strong>";

// Task 3: Style Multiple Elements
let notes = document.getElementsByClassName("note");

for (let i = 0; i < notes.length; i++) {
    notes[i].style.fontStyle = "italic";
}
// Task 4: Add New Paragraph
let newPara = document.createElement("p");
newPara.innerText ="This paragraph was added using JavaScript!";
document.getElementById("container").appendChild(newPara);

// Task 5: Change Image Source
let image = document.getElementById("myImage");
image.src = "https://devopedia.org/images/article/282/2000.1595439379.jpg";

// Task 6: innerHTML, innerText, textContent
// Select h1
let mainHeading =document.getElementById("main-heading");

// Log innerText
console.log(mainHeading.innerText);

// Change innerHTML
mainHeading.innerHTML ='Welcome <span>Student</span>';

// Select paragraph using class
let description =document.getElementsByClassName("description")[0];
description.textContent = "DOM is powerful";
description.style.color = "blue";

// Select buttons
let buttons =document.querySelectorAll("button");
// Change second button text
buttons[1].innerText = "Clicked!";

// Select span
let span =document.querySelector("div span");

// Compare innerText and textContent
console.log("innerText:", span.innerText);
console.log("textContent:", span.textContent);

// Task 7: Generate 5x5 Table
let table = document.createElement("table");
for (let row = 1; row <= 5; row++) {
    let tr = document.createElement("tr");
    for (let col = 1; col <= 5; col++) {
        let td = document.createElement("td");
        td.innerText = row + "," + col;
        tr.appendChild(td);
    }
    table.appendChild(tr);
}
document.getElementById("tableContainer").appendChild(table);