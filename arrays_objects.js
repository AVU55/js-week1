// Object Examples
let me = {
    name: "John Doe",
    age: 30,
    profession: "Developer",
    "likes JavaScript": true
}

console.log("Name: " + me.name);
console.log("Age: " + me.age);
console.log("Profession: " + me.profession);
console.log("Likes JavaScript: " + me["likes JavaScript"]);


// Array Examples
let colors = ["Red", "Green", "Blue", "Yellow"];

for (let color in colors) {
    console.log(colors[color]);
}