console.log("Hello World!");

var name = "Alyssa"
console.log(name);
console.log("Name: ", name);
console.log("Name: "+ name);

let fname = "Alyssa";
fname = "Lypot";
const lname = "Ban-o";
console.log("My name is " + fname + "" + lname);

const first = 20;
const second = 50;
const sum = first + second;
console.log("The sum is", sum);
const difference = first - second;
console.log("The difference is", difference);
const product= first * second;
console.log("The product is", product);
const quotient = first + second;
console.log("The quotient is", quotient);

for(let a = 0; a<5; a++) {
    console.log(a);   
}

let counter = 10;
while(counter > 0) {
    console.log(a);
}

const student = ["Lypot", "Lys", "Aly"];
student.forEach((s) => {
    console.log("Hello World", s);
})

const age = 18;
if (age >= 18) {
    console.log("You are legal age");
}
else {
    console.log("You are minor");
}

const ages = ["18", "10", "20", "9",];

ages.forEach(age => {
    if (age >= 18) {
    console.log(age + "is legal age");
} else {
    console.log(age + "is minor age");
    }
});