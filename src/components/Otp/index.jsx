import React from 'react'

import { useState , useEffect , useRef } from "react"

const Otp = ({length=4 ,handleSubmit}) => {
  const [otp,setOtp] = useState(new Array(length).fill(""))
  const inputRefs = useRef([])
   
  useEffect(()=>{
    inputRefs.current[0].focus()
  },[])

  const handleChange = (e,idx) => {
    const value = e.target.value

    const newOtp = [...otp]

    newOtp[idx] = value.substring(value.length-1)

    setOtp(newOtp)
    
    const combinedOtp = newOtp.join("")

    if (combinedOtp.length===length) handleSubmit(combinedOtp);

    inputRefs.current[idx+1]?.focus()
  }

  const handleKeyChange = (e , idx) =>{
    if (e.key==="Backspace" && !otp[idx]) {
        inputRefs.current[idx-1]?.focus()
        }
    } 

  const handleClick = (idx) => {
    inputRefs.current[idx].setSelectionRange(1,1)
  }


  console.log(otp)

  return (
    <div className='text-center mt-3 gap-2 flex justify-center'>
        {otp.map((ele,idx)=>{
            return (
                <input 
                className='rounded-sm bg-white w-[140px] h-[140px] outline-none text-center text-3xl'
                key={idx}
                value={ele}
                ref={(el)=>(inputRefs.current[idx]=el)}
                onChange={(e)=>handleChange(e,idx)}
                onKeyDown={(e)=>handleKeyChange(e,idx)}
                onClick={(idx)=>handleClick(idx)}
                />
            )
        })}
    </div>
  )
}

export default Otp
