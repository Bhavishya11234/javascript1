// dates
let mydate = new Date()
console.log(mydate);
console.log(mydate.toString());
console.log(mydate.toDateString());
console.log(mydate.toJSON());
console.log(mydate.toLocaleDateString());
console.log(mydate.toTimeString());

console.log(mydate.toLocaleString());
console.log(mydate.toUTCString());
console.log(mydate.toISOString());
console.log(typeof mydate);
let mycreatedate  =new Date(2023 ,0,2)
let mycreatedate1  =new Date(2023 ,0,4,4 ,2)

console.log(mycreatedate1.toLocaleString());

 

let dt = new Date ("01-14-2023");
console.log(dt.toLocaleString());

let mytimestamp = Date.now()
console.log(mytimestamp);

console.log(mycreatedate1.getTime());
console.log(Math.floor(Date.now()/1000));

let newdate = new Date();
console.log(newdate.getDate());
console.log(newdate.getDay());
console.log(newdate.getFullYear());
console.log(newdate.getHours());
console.log(newdate.getMonth() +1);
console.log(newdate.getTime());



newdate.toLocaleString('default' , {
    weekday: "long",
    timeZone: " "
})

