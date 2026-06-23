//reduce()

const products = [
  {
     id: 1,
      name: "Laptop",
       category: "Electronics",
        price: 50000, 
        quantity: 2 
    },
  { id: 2, name: "Mouse", category: "Electronics", price: 80000, quantity: 5 },
  {
    id: 3,
    name: "Keyboard",
    category: "Electronics",
    price: 1000,
    quantity: 3,
  },
  {
    id: 4,
    name: "Office Chair",
    category: "Furniture",
    price: 7000,
    quantity: 1,
  },
  { id: 5, name: "Desk", category: "Furniture", price: 12000, quantity: 1 },
];

//Total stock value
//price x quantity

const totalValue = products.reduce((acc, pdt) => {
  return acc + pdt.price * pdt.quantity;
}, 0);
//console.log(totalValue);

//Most expensive product
//when no initial values are given,
//acc=first element of the array
//iteration starts from sec eleemnt

const expensive = products.reduce((acc, pdt) => {
  return pdt.price > acc.price ? pdt : acc;
});

//console.log(expensive);

//Cheapest element
//******************************** */
//Group products by category

const grouped = products.reduce((acc,pdt)=>{
    if(!acc[pdt.category])
    {
        acc[pdt.category]=[];
    }
    acc[pdt.category].push(pdt);
    return acc
},{})
//console.log(grouped)

//create a list of product names
const names = products.reduce((acc,pdt)=>{
   
    acc.push(pdt.name)
    return acc
},[])
console.log(names)

//total quantity in the dataset 
/**************************** */
// create a price summary
/******************* */

//count the  products by category
//*************************** */
