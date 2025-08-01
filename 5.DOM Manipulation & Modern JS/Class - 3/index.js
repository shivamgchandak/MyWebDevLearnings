// //adding 100 para
// const t1 = performance.now();

// for(let i=1 ; i<=100 ; i++){
//     let newElement = document.createElement('p');
//     newElement.textContent = 'this is Para ' + i;

//     document.body.appendChild(newElement);
// }

// const t2 = performance.now();
// console.log("this took " + (t2-t1) + " ms.");


// //optimizing a bit
// const t3 = performance.now();

// let myDiv = document.createElement('div');

// for(let i=1 ; i<=100 ; i++){
//     let element = document.createElement('p');
//     element.textContent = 'this is Para ' + i;

//     myDiv.appendChild(element);    
// }
// document.body.appendChild(myDiv);
// const t4 = performance.now();

// console.log("this took " + (t4-t3) + " ms.");


// //document fragment

// let fragment = document.createDocumentFragment();
// for(let i=1 ; i<=100 ; i++){
//     let element = document.createElement('p');
//     element.textContent = 'this is Para ' + i;

//     fragment.appendChild(element);
// }
// document.body.appendChild(fragment);


//single-threading
function addPara()
{
    let para = document.createElement('p');
    para.textContent = 'JS is single';
    document.body.appendChild(para);
}

function appendNewMessage()
{
    let para = document.createElement('p');
    para.textContent = 'kya hall chal';
    document.body.appendChild(para);
}

addPara();
appendNewMessage();


//setTimeout

setTimeout(function(){
    console.log('Hello jee');
},5000);

