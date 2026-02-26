//An event is a signal that something has happened

// We are going to create a class called EventEmmiter
const EventEmitter = require('events');
// Then we create an object called emmiter in the class
const emmiter = new EventEmitter();

// In node.js we commonly use 2 main methods of evnt

//on: to listen 
emmiter.on(
    'messageLogged', 
    function(){
        console.log("The listner is called");
    }
);

//emit: to signal and produce noise or something
 emmiter.emit('messageLogged');