import React, { useEffect, useState } from 'react'

export default function DemoUseEffect() {
    const [count, setCount] = useState<number>(0)
    const [email, setEmail] = useState<string>("")
    //Truong hop 1: useEffect chỉ có callback
    useEffect(() => {
        console.log("UseEffect trường họp 1 được gọi");
        
    })
    //trường họp 2: useEffect có callback và []
    useEffect(() =>{
        console.log("UseEffect trường họp 2 được gọi");
        
    }, [])

    useEffect(()=>{
        console.log("UseEffect trường họp 3 được gọi");
        
    },[count])
  return (
    <div>DemoUseEffect
        <button onClick={()=>setCount(count +1)}>count</button>
    </div>
  )
}
