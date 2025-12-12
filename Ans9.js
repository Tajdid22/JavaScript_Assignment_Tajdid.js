//Fucntion Parameters

//Default

function person(name = "Tajdid"){
    console.log(`Hello ${name}`);
}
person();

//Rest

function sum(...nums){
    return nums.reduce((a,b)=>a+b,0);
}

//Spread pari na Jewel Sir(Onekgula Kannar Emoji)