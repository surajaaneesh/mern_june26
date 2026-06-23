
// find()  with sec arg to the callback
//return the first element matching the req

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

/* const found = arr.find((item)=>{
    return item.name ==="Catherine"
    
})
console.log(found) */

 const found = arr.find((item)=>{
    return item.mark < 50
    
})
console.log(found)