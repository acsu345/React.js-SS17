import React from 'react'

type PropsTypes = {
    name?: string,
    email?: string,

}
export default function DemoFunctionComponent({email="phuc@gmail.com" ,name = "Nguyen Hoang Phuc"}:PropsTypes) {
  return (
    <div>DemoFunctionComponent
        <h2>Email: {email}</h2>
        <h2>Name: {name}</h2>
    </div>
  )
}
