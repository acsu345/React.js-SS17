import React from 'react'

type PropsTypes ={
    name: string
}
export default function Exercise01({name = "Nguyễn Văn A"}:PropsTypes) {
  return <div>
    <h3>Name: {name}</h3>
  </div>
  
}
