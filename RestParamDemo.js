function sum(...num)
{
    console.log(num)
}


console.log(sum(1,230)) //js call
console.log(sum(1,2,30))
console.log(sum(1,2,30,133))
console.log(sum(1))

//Rest with Normal params
function Sample(values ,...num)

{
    console.log(values)
    console.log(num)
}
Sample(1000,20,258)

//Destructuring 
const nums =[10,20,30,40]
 const [first,second,...rem] = nums
 console.log(first)
 console.log(second)
 console.log(rem)


 //Rest in Object destructuring
 const student ={
    name: "Akul",
    age:22,
    course:"JS"
    
}

const {name,...details} = student
console.log(name)
console.log(details)