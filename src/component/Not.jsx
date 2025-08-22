import React from 'react'
import img from '../assets/not_found.png'
import { IoMdArrowRoundBack } from "react-icons/io";






function Not() {

  const handleBack=()=>{
    window.location.reload();
  }
  

  return (

   <>
   <button  onClick={handleBack} className="p-2 bg-red-500 text-white rounded">
      <IoMdArrowRoundBack />
    </button>
   
    <div className='w-full h-[300px] flex items-center justify-center'>
      
      <img style={{opacity:'0.5'}} src={img} alt="Not_found" width={400} />
      </div>
   </>
                
               
                  
                

      
    
  )
}

export default Not
