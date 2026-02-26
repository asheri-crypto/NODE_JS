// Basic os module methods

const os = require('os');

console.log("Free memory : " + os.freemem());
// it will sow th free memory of the PC
console.log("Memory used :" + os.totalmem());
// It will show the total memory of the OC
console.log("Host name: " + os.hostname());
// It will show the hostname of the PC
console.log("Name of the os : " + os.type());
// It will show the name of the OS you are in
console.log("Architecture :: " + os.arch());
// It will show the architecture of the OS you are currently working in
console.log("Platform  : " + os.platform());
// It woll show the platforms of the OS you are working in
console.log("The endiarness :" + os.endianness());
// It will output the way the OS sotres the data in your PC BE nad LE.
console.log("The temp directory is :" + os.tmpdir());
// It will show the default temp directory of your OS
