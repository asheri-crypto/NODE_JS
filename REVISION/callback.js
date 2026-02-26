 // we are going to make a call back function


 const fs = require("fs");

//Set timeout

setTimeout(
    () => {
     console.log("The 2 seconds");
    },
 2000
);

//Promise
 const p = new promise (
    (resolve,reject) => {
        let  a = 2+2 
        if(a == 2){
            resolve('success')
        }
        else {
            reject('failed')
        }
    }
 )

 // it will be called when the resolved is done
 p.then (
 (message) => {
   console.lpg("It has benn " + message);
 }
 )

 //it will be done when reject is done
 p.catch(
    (message) =>
    {
        console.log('It has ' + message);
    }
 )

 //ASYNC HELPS US TO MAKE A PROMISE
 //AWAIT SOLVES THE SYNCHRONOUS WAY OF THE ASYNC FUNCTIONS
 