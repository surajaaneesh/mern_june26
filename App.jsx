import "./App.css";
import ClassDemo from "./ClassDemo";
import CounterDemo from "./CounterDemo";
import Login from "./Login";
function App() {
  return (
    <>
     {/*   <ClassDemo />  */}
    {/*   <CounterDemo /> */}
    <Login />
    </>
  );
}
export default App;

/*

//passing all the props using spread operator

function App() {
  const book = {
    title: "The Secrets",
    author: "Rhonda Byrne",
    year: 2000,
    ISBN: "gtt5555",
  };

  return (
    <>
      <h2>Welcome to REACT</h2>
      <Welcome {...book} />
    </>
  );
}
export default App;

*/

//passing multiple values as object
/*
function App() {
  const book = {
    title: "The Secrets",
    author: "Rhonda Byrne",
    year: 2000,
    ISBN: "gtt5555",
  };

  return (
    <>
      <h2>Welcome to REACT</h2>
      <Welcome b={book} />
    </>
  );
}
export default App;
*/
/*


function App() {

   let title ="The Secrets"
   let author = "Rhonda Byrne" 

  return (
    <>
   
    <h2>Welcome to REACT</h2>
    <Welcome t={title} a = {author}/>
    
    </>
  )
}

*/

//export default App;

/*
import './App.css'
import ModuleDemo, { ModuleDemo1, ModuleDemo3 } from './ModuleDemo'


function App() {
 

  return (
    <>
   
    <h2>Welcome to REACT</h2>
    <ModuleDemo />
    <ModuleDemo1 />
    <ModuleDemo3 />
    </>
  )
}

export default App



*/
