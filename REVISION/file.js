//File system module helps us to  access physical file system. 
// The fs module is responsible for all the asynchronous and synchrnu=ous 

//IMPORT IT
const fs = require("fs");

/* IN FILE  SYSTEM WE USE THIS SYNAX
   fs.readFile/writeFile/open/AppendFile(
   'Filename',
   'mode/text'
    call back function(){
    
    }
   );
*/

//READING THE FILE

fs.readFile(
    "file.txt",
    function (err,data)
    {
    if(err){
     throw err;
    }
    else{
        console.log(data);
    }
});

//WRITING A FILE

fs.writeFile( 
    "do.txt" ,
    "We are going to do great things",
    function(err){
          if(err){
            throw err
          }
          else{
            console.log("It has been done succefully");
          }
    }

);

//APPENDING IN THE FILE

  fs.appendFile(
      "file.txt",
      "We will start very soon",
      function(err){
        if(err){
            throw err
        }
        else {
         console.log("Done succefully");
        }
      }
  );

 // OPENING A FILE
 fs.open(
    "file.txt",
    "r",
    function(err){
        if(err){
            throw err
        }
        else{
            console.log("File opened succefully");
        }
    }

 );
 // CLOSE THE FILE
  fs.close(
    "file.txt",
    function(err){
        if(err){
            throw err;
        }
        else{
            console.log("File closed succefully");
        }
    }
  );

  /* 
   These are the common modes for file system
   r: reading
   w: writing
   a: appending
   r+: reading and writing
   w+: reading and writing
   a+: reading and appending
   rs: reading in synchrnous mode
   rs+: reading and writing in sync mode
   wx: writing in a file and fails if it exists
   ax::appending fiel and fail if it exists
  */

 fs.stat('file.txt', function (err, stats) {
 if (err) {
 return console.error(err);
 }
 else{
 console.log(stats);
 console.log("Got file info successfully!");
 }
 // Check file type
 console.log("isFile ? " + stats.isFile());
 console.log("isDirectory ? " + stats.isDirectory()); 
});