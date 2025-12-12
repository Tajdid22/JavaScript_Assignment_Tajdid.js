const user = {
    name: "Tajdid",
    age: 22,
    address: "Dhaka"
};

console.log(user.name)
console.log(user["age"])

console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));



const {name, age } = user;
console.log(name, age);