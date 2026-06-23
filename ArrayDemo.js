const persons = ["Rahul", "Meera", "Rony", "Leena", "Reena"];

//push() -> add to the end
persons.push("Teena");
console.log(persons);

//unshift() -> add to the beginning

persons.unshift("Mathew");
console.log(persons);

//pop() -> remove the element from the end
persons.pop();
console.log("after pop()");
console.log(persons);

//shift() -> removes the elemnt from the beginning
persons.shift();
console.log("after shift()");
console.log(persons);



//looping thru the array

/*
for()
for ..of
forEach

*/

//for..of 

for(let p of persons)
{
  console.log(p)
}

// forEach

persons.forEach(function(p){
   console.log(p)
})
