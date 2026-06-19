const numbers =[1,2,3,4]
const copyNumbers =[...numbers]
console.log(numbers)
console.log(copyNumbers)

const arr1 =[1,2,3,4]
const arr2 =[.4,5,6,8]
const arr3 = [...arr1,...arr2]
console.log(arr3)

// add elemnts

const arr=[1,2,3,4]
const newArr = [10,...arr,40]
console.log(newArr)

// as fn parameters
const ParamArr=[10,2,3]

function sum(a,b,c)
{
    return a+b+c
}

console.log(sum(...ParamArr)) // spread
console.log(sum(1,2,3)) //js call

