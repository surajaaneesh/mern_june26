/* // forEach()
const arr =[
{
    name: "Alice",
    mark:55,
    place:"TVM"
},
{
    name: "Bob",
    mark:545,
    place:"EKM"
},
{
    name: "Daniel",
    mark:25,
    place:"PKD"
},
{
    name: "Catherine",
    mark:60,
    place:"TCR"
}];
let sum=0;
arr.forEach((item)=>{
    console.log(item.name)
sum =sum+item.mark

})
console.log(sum)
 */

// forEach() with sec arg to the callback
const arr = [
  {
    name: "Alice",
    mark: 55,
    place: "TVM",
  },
  {
    name: "Bob",
    mark: 545,
    place: "EKM",
  },
  {
    name: "Daniel",
    mark: 25,
    place: "PKD",
  },
  {
    name: "Catherine",
    mark: 60,
    place: "TCR",
  },
];
let sum = 0;
arr.forEach((item,index)=>{
   // console.log(index+"  - "+item.name);
  
})