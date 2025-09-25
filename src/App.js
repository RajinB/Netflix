// import './app.css'
// import Count from './components/Count';
// import Counter from './components/Counter';
// import Header from './components/header'
// import {useState} from 'react'
// const data = "brother"
// function App() {
//   let [count,setCount] = useState(0);
//   function addCount(){
//     setCount(count+1);
//   }
//   let [set,setState] = useState(false);
//   return (
//     <div>
//       <button onClick={addCount}>Add</button>
//       <Counter count={count}/>
//       <Header/>
//       <h1 className='hello' style={{color:"green",fontStyle:"italic"}}>Rajin B</h1>
//       <p>Hai {data}</p>
//       <h1 onClick={()=>setState(!set)}>show/hide</h1>
//       {set && <Count/>}
//     </div>
//   );
// }

// export default App;


// import React, { useState } from 'react';
// import './app.css';

// function App() {
//   const [ToDos,setToDos] = useState([]);
//   const [ToDo,setToDo] = useState('');
//   return (
//     <div className="app">
//       <div className="mainHeading">
//         <h1>ToDo List</h1>
//       </div>
//       <div className="subHeading">
//         <br />
//         <h2>Whoop, it's Wednesday 🌝 ☕ </h2>
//       </div>
//       <div className="input">
//         <input value={ToDo} onChange={(e)=>setToDo(e.target.value)} type="text" placeholder="🖊️ Add item..." />
//         <i onClick={()=>setToDos([...ToDos,{id: Date.now(), text :ToDo, status : false}])} className="fas fa-plus"></i>
//       </div>
//       <div className="todos">
//         { ToDos.map((obj)=>{
//           return (
//             <div className="todo">
//               <div className="left">
//                 <input onChange={(e)=>{
//                   console.log(e.target.checked);
//                   console.log(obj);
//                   setToDos(ToDos.filter((obj2)=>{
//                     if(obj2.id===obj.id){
//                       obj.status=e.target.checked
//                     }
//                     return obj2
//                   }))
//                 }} value={obj.status} type="checkbox" name="" id="" />
//                 <p>{obj.text}</p>
//               </div>
//               <div className="right">
//                 <i className="fas fa-times"></i>
//               </div>
//             </div>
//           )
//         })}
//         { ToDos.map((obj)=>{
//           if(obj.status){
//             return (<h1>{obj.text}</h1>)
//           }
//           return null
//         })}
//       </div>
//     </div>
//   );
// }

// export default App;


import React from 'react'
import NavBar from './components/NavBar/NavBar'
import './app.css'
import Banner from './components/Banner/Banner'
import RowPost from './components/RowPost/RowPost'
import { originals,actions } from '../src/Constants/ULRs'

function App() {
  return (
    <div>
      <NavBar/>
      <Banner/>
      <RowPost title='Netflix Originals' url={originals} show='tv'/>
      <RowPost title='Actions' url={actions} show='movie'/>
    </div>
  )
}

export default App
