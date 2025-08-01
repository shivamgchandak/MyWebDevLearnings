// console.log('kaise ho saree');

// run(); //will work either written before or after function

// function run(){
//     console.log('running');
// }

// run(); //will work either written before or after function

// //stand(); won't work if written before function

// let stand = function walk(){
//     console.log('walking');
// };

// //walk(); won't work
// stand();


// let x=1;
// x='a';

// console.log(x);


// function sum(a,b){
//     return a+b;
// }

// console.log(sum(1,2));
// console.log(sum(1));
// console.log(sum());
// console.log(sum(1,2,3,4,5));



// if multiple parameters given 

// function sum(a,b){
//     let total=0;
//     for(let value of arguments)
//     total = total + value;
// return total;
// }

// let ans = sum(1,2,3,4,5,6)
// console.log(ans);



// function sum(...args){
//     console.log(args);
// }

// sum(1,2,3,4,5,6);



//getter, setter
//getter -> access properties
//setter -> change or mutate proprety

// let person = {
//     fName : 'Love',
//     lName :'Babbar',

//     get fullName(){
//         return `${person.fName} ${person.lName}`
//     },

//     set fullName(value){
//         let parts = value.split(' ');
//         this.fName = parts[0];
//         this.lName = parts[1];
//     }
// };

// console.log(person.fullName);

// person.fullName = 'Rahul Kumar';
// console.log(person.fullName);



//error handling

let person = {
    fName : 'Love',
    lName :'Babbar',

    get fullName(){
        return `${person.fName} ${person.lName}`
    },

    set fullName(value){
        if(typeof value !== String){
            throw new Error("You have not sent a string");
        }
        let parts = value.split(' ');
        this.fName = parts[0];
        this.lName = parts[1];
    }
};

try{
    person.fullName = 'rahul kumar';
}
catch(e){
    alert(e);
}

console.log(person.fullName);