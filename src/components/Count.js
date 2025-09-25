import React, { useEffect, useState } from 'react'

function Count() {
    let [count,setCount] = useState(0);
    useEffect(()=>{
        console.log('Mounting....')
        return ()=>{
            console.log('Unmounding...')
        }
    },[])
  return (
    <div>
        <button onClick={()=>setCount(count+1)}>increment</button>
      <h1>Hello component : {count}</h1>
    </div>
  )
}

export default Count
