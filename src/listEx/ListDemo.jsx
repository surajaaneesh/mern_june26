import React from 'react'
function ListDemo() {
    const users =[
        {id:1, name:'Nilam',course:'JS'},
         {id:2, name:'Nithilan',course:'JS'},
          {id:3, name:'Akul',course:'JS'},
           {id:4, name:'Madhav',course:'JS'}
    ]
  return (
   <div>
    List Demo
    <ul>
  {users.map(user=>(
    <li key={user.id}><h2>{user.name}</h2><h2>{user.course}</h2></li>
  ))}
</ul>
 </div>
  )
  
}

export default ListDemo


/*
function ListDemo() {
    const names =['Reena','Meena','Leena'];
  return (
   <div>
    List Demo
  
<ul>
    {names.map((n,index)=>(
        <li key={index}>{n}</li>
    ))}
</ul>
 </div>
  )
  
}

export default ListDemo

*/