// Filename: main.js

// Importing the func.js module

// The ./ says that the func module
// is in the same directory as 
// the main.js file

const f = require('./log'); // ✅ correct
// Require returns an object with add()
// and stores it in the f variable 
// which is used to invoke the required 

const result = f(10, 5); // ✅ NOT f.add() — call directly

console.log('The result is:', result)