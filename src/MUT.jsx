import { List } from 'immutable'
import React, { useState } from 'react'

export default function MUT() {
    const[count,setCount]=useState(0)
    const[data,setData]=useState("")
    const[info,setInfo]=useState(List())
    const[num,setNum]=useState()

    const toadd=()=>{
        const x=info.push(data)
        setInfo(x)
        setData("")
    }

const todele=(i)=>{
const y =info.delete(i)
setInfo(y)



    }
  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>{setCount(count+1)}}>CLICK COUNT</button>
      <br />
  
      <h1>NAME: <input type="text" value={data} onChange={(e)=>{setData(e.target.value)}}/></h1>
      <h1>DELETE: <input type="number" value={num}  onChange={(i)=>{setNum(i.target.value)}}/></h1>
      
<br />
<br />
<button onClick={toadd}>TO ADD</button>

<button onClick={()=>{todele(num)}}>TO DELETE</button>
{info.map((x,index)=>(
<div key={index}>
    <h1>Name:{x}</h1>
</div>
))}
    </div>
  )
}