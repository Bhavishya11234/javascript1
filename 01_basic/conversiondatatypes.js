let  score = "33abc" 
let score1 = null
let score2 = undefined 
let score3 = true

// const {score1} = req.body
console.log(typeof score);
console.log(  typeof (score));
console.log(typeof score1);
console.log(typeof score2);
console.log(typeof score3);




 let valueINnumber = Number(score)
  let valueINnumber1 = Number(score1)
 let valueINnumber2 = Number(score2)
 let valueINnumber3 = Number(score3)

console.log( typeof valueINnumber);
console.log(  valueINnumber); // output NaN means not a number
// we can check that it is nan or not
console.log( typeof valueINnumber1);
console.log(  valueINnumber1);
console.log( typeof valueINnumber2);
console.log(  valueINnumber2);
console.log( typeof valueINnumber3);
console.log(  valueINnumber3);
// "33" => 33
// ""33abc =>nan
// true => 1 ; false => 0

let isloggedin = 1
let booleanisloggedin = Boolean (isloggedin)
console.log(booleanisloggedin);
 /*
 1=> true  ; 0 => false
 ""=> false 
 "bhavishya" =>false
 */

 let somenumber = 33
 let stringnumber = string(somenumber)
 console.log(somenumber);
 console.log(typeof somenumber)
 