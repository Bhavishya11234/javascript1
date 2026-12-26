//
  /*
  data ko memory m kis trah se rkhana jata h aur 
  kis trah se access kra jaata h uske basis pe 
  2 types h
  #primitive datatype  (call by value)
  7 types :  string , number , boolean , null  , undefined  , symbol , 
   BigInt


    # REFERENCE type (non primitive)
    arrays , objects , functions


  */
// non primitive ka datatype obj aata h
// function ka function  aata h 

const score = false ;
const scorevalue = 100.3;
const isLoggedin = false ;
const outsidetemp = null
let useremail ;

const id = Symbol('123')
const anotherid = Symbol('123')

console.log(id === anotherid);

const bignumber =556556465n
const heros  = ["shaktiman " , "naagraj" , "doga"]
 let myobj = {
  name: "hitesh",
  age: 22 ,
}


const myfunction =  function (){
  console.log("hello world");
}
console.log(typeof myobj);
console.log (typeof outsidetemp);
console.log(typeof myfunction);
console.log(typeof bignumber);

console.log(typeof heros);
