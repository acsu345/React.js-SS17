//#region Phạm vi để import các file hoặc thư viện bên ngoài hoặc các biến toàn cục
import { useState } from 'react'


//#endregion
export default function DemoState() {
    //#region Phạm vi viết logic code và sử dụng các react hook
    const [count, setCount] = useState<number>(0)


    const handleIncrease = () =>{
        //Cập nhật giá trị 
        setCount(count + 1)
    }
    //#endregion
  return (
    <div>
        <h2>Count: {count}</h2>
        <button onClick={handleIncrease}>CLICK ME !!!👇</button>
    </div>
  )
}
