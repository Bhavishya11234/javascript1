// console.log(2>1);
// console.log(2>=1);

console.log("2">1);
console.log("02" >1);
console.log("abc" > 1);
console.log(null >0);
console.log(null>=0);
console.log(null==0);
// reason is that an equality check == and comparison > < >= 
// <= work differently .
/*comparison convert null to a  number , trating it as 0
that's why null>= 0 is true and null>0 is false 
*/

// console.log(undefined == 0);
// console.log(undefined>=0);
// console.log(undefined<=0);  is trah ke comparison ko avoid krte h


// ===  strict conversion
console.log("2"===2);


