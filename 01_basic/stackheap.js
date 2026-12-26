//  memory are two types 
// heap and stack 
// stack (primitive )   , heap (non primitive)  


let myyoutubename ="hiteshchaudhary.com"

let anothername  =    myyoutubename
anothername = "chaiandcode"
   console.log(anothername);
   
console.log(myyoutubename);




let userone = {
    email: "user@google.com",
    upi: "user@ybl"
}

let usertwo = userone 

usertwo.email = "hitesh@gmail.com"
console.log(userone.email);