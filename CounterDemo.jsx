import React, { useState } from 'react'
import Counter2 from './Counter2';
import COunter from './COunter';

function CounterDemo() {
    const [count,setCount] =useState(10);


  return (
    <>
     <div>CounterDemo</div>
     {count}
       <button onClick={()=>setCount(count+1)}>Increment</button> 
      <Counter2 c={count} />
      <COunter c={count} />
    </>
   
  )
}

export default CounterDemo






/*
function CounterDemo() {
    let count =0;
 const  increment=()=>
    {
        count=count+1
        console.log(count)
    } 
  return (
    <>
     <div>CounterDemo</div>
       <button onClick={increment}>Increment</button> 
      count:{count+1}
    </>
   
  )
}

export default CounterDemo

*/



/*
function CounterDemo() {
    const [count,setCount] =useState(0);
  return (
    <>
     <div>CounterDemo</div>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      count:{count}
    </>
   
  )
}

export default CounterDemo*/
