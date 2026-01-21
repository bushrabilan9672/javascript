//Object -- is used any where you take the variable and you treat the variable as an object.
//subaru --properties-(color,model,size) Methods-(move,stop,park)
//properties--(name,age,gender) 
//method--(walking,eating,sleeping).
//object within an object-nested objects
let student = {
    name:"rahma",
    age:20,
    address:{
        POBox:"02200",
        constituency:"Township",
        home:"Bula sky"
    }
}
console.log(student.name)
console.log(student.age)
console.log(student.address.constituency)


//Array within an object
let lecturers = {
    name:"Mr.Muhamud",
    age:"60",
    hobbies:["Teaching","Reading","Studying"]

}
console.log(lecturers.name)
console.log(lecturers.hobbies[1])
console.log(lecturers.hobbies[2])

//Object inside an array

//Object inside an array

let cars = [
   {
    name: "BMW",
    model:"New model",
    year:2017
   },
    {name: "Subaru",
    model:"Old model",
    year:2018
   },
   {
    name: "probox",
    model:"Latest model",
    year:2022
   }
]; // Added a semicolon to the end of the array declaration

console.log(cars[1].model); // Removed the extra dot before the bracket

let fruit = [
    {
    name:"Banana",
    type:"ripe",
    color:"green",
},   
   { name:"Mango",
    type:"unripe",
    color:"yellow",
},
{ name:"Apple",
    type:"unripe",
    color:"red",
},

    ]
console.log(fruit[1].type)