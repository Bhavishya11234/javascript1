const name = "hitesh";
const repocount = 50;
// console.log(name +repocount + "value"); outdated syntax

console.log(`hello my name is ${name} and my repocount is ${repocount}`);


const gamename = new String ('hitesh-hc')
console.log(gamename.__proto__);

console.log(gamename.length);
console.log(gamename.toUpperCase());
console.log(gamename.charAt(2));// konsi position pe konsa character h 
console.log(gamename.indexOf('t')); // index btata h
 const newstring = gamename.substring(0, 4); // slicing

 console.log(newstring);

  
const anotherstring = gamename.slice(-8 ,4);
console.log(anotherstring);

const newstringone = "   hitesh      "
console.log(newstringone);
console.log(newstringone.trim());// to trim prefix suffix extra spaces


const url = "https://hitesh.com/hitesh%20chaudhary"
console.log(url.replace('%20','-'));

console.log(url.includes('sundar'));


console.log(gamename.split('-'));
 