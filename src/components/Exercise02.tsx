import React from 'react'

type PropsTypes = {
    id: number,
    name: string,
    price : number,
    quantity: number
}
export default function Exercise02({id = 1, name = "Coca cola", price = 1000, quantity = 10 }: PropsTypes) {
  return (
    <div>
        <h2>Thông tin sản phẩm</h2>
        <p>Id: {id}</p>
        <p>Name: {name}</p>
        <p>PriceL {price} $</p>
        <p>Quantity: {quantity}</p>
    </div>
  )
}
