//Task 2: Selection by ID
const containerDiv = document.getElementById("container");
console.log("Container Div:", containerDiv);

//Task 3: Selection by Query
const headerH2 = document.querySelector(".tittle");
console.log("Header H2:",headerH2);

//Task 4: Change Text
headerH2.textContent = "DOM Practice Header";

//Task 5: Change Style
headerH2.style.color = "blue";

//Task 6: Create Element
const newP = document.createElement("P");

//Task 7: Set Content and Attribute
newP.textContent = "This is a new paragraph."
newP.setAttribute("data-status","created");

//Task 8: Append Child
containerDiv.appendChild(newP);

//Task 9:Query All paragraphs
const allPragraphs = document.querySelector("p");
console.log("All Pragraphs:",allPragraphs.length);

//Task 10: Loop and Style
allPragraphs.forEach(function(p) {
    p.style.backgroundColor = "lightgray";
});
