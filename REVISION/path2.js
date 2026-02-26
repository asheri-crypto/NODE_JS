//We are going to make practicals about the file path module

//import the module

const path = require('path');

//let's create the path

const myPath = "C:\Users\HP\Pictures\my FAVS\SAD SONGS\GROOVE\groove.mp4";

console.log('=== PATH MODULE DEMO ===\n');

console.log('Original path:', myPath);
//Normalise : remove extra \ ,check . for current directory and .. to fo back
console.log('normalize: ', path.normalize(myPath));
//DIRECTORY NAME : PATH.DIRNAME()
console.log('dirname:   ', path.dirname(myPath));
//Base name: the name of the last path ( current file)
console.log('basename:  ', path.basename(myPath));
//EXTENSION NAME: it checks the name of the extension and returns it
console.log('extname:   ', path.extname(myPath));
//It checks if the path is absolute : from root or relative : not from root
console.log('isAbsolute:', path.isAbsolute(myPath));
// JOINS THE FILE PATHS
console.log('\njoin:');
console.log(path.join('C:\\Users', 'HP', 'Documents', 'file.js'));
// RETURNING HTE ABSOLUTE PATH OF THE FILE
console.log('\nresolve:');
console.log(path.resolve('file.js'));
// IT RETURNS THE RELATIVE PATH OF THE FILE FROM ONE POINT TO ANOTHER
console.log('\nrelative:');
console.log(path.relative('C:\\Users\\HP', myPath));
// IT BREAKS THE FILE STRING INTO AN OBJECT
console.log('\nparse:');
console.log(path.parse(myPath));
// IT JOINS AN OBJECT INTO A STRING
console.log('\nformat:');
console.log(path.format({
    dir:  'C:\\Users\\HP\\Documents',
    base: 'newfile.js'
}));

//WE ARE GOING TO SEPARATE THE FILE USING path.sep

console.log("File separated :" + path.sep(myPath));
