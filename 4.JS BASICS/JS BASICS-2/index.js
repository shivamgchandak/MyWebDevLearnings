console.log('chaliyea shuru karte hai')

//factory function

// function createRectangle() {

//     return rectangle ={
//         length: 1,
//         breadth: 2,

//         draw() {
//             console.log('drawing rectangle')
//         }

//     };

    

// }

// let rectangleObj1 = createRectangle();


//constructor function

// function CreateRectangle(length,breadth){
//     this.l = length;
//     this.b = breadth;
//     this.draw = function(){
//         console.log('drawing');
//     }

// }

// let rectangle1 = new CreateRectangle(5,4);

// rectangle1.color = 'yellow';

// console.log(rectangle1);


//for-in-loop

// let rect = {
//     length : 2,
//     breadth : 4
// };

//keys are reflected through key variables
//values are reflected through rect[key]
// for(let key in rect){
//     console.log(key,rect[key]);
// }



//obj-cloning itreation

// let src={
//     a :1,
//     b:2,
//     c: 3
// };

// let dest={};

// for(let key in src){
//     dest[key]= src[key];
// }

// console.log(src);
// console.log(dest);
// src.a++;
// console.log(src);
// console.log(dest);


//obj-cloning assign

let src={
    a :1,
    b:2,
    c: 3
};

let src1={
    value:10
};

let dest= Object.assign({} , src , src1);

console.log(dest);


