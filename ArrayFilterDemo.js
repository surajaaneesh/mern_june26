
// filter  with sec arg to the callback
//return elements matching the req

const arr = [
  {
    name: "Alice",
    mark: 55,
    place: "TVM",
  },
  {
    name: "Bob",
    mark: 54,
    place: "EKM",
  },
  {
    name: "Daniel",
    mark: 25,
    place: "PKD",
  },
  {
    name: "Catherine",
    mark: 40,
    place: "TCR",
  },
];




/*  const found = arr.filter((item)=>{
    return item.mark <50
    
})
console.log(found)
console.log(arr) */

 const found = arr.filter((item,index)=>{
    return index<2
})
console.log(found)
//console.log(arr)