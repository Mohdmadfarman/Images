import React, { useContext, useState } from 'react'
import Original from './component/Original'
import { Route, Routes } from 'react-router-dom'
import Cards from './component/Cards'
import { Context } from './context_Api/Context_item'
import Orderplace from './component/Orderplace'
import Not from './component/Not'


function App() {
  

  const {store}=useContext(Context)
  

  return (
    <div>
      <Routes>
        <Route path='/' element={<Original/>}/>
        <Route path='/card' element={<Cards />}/>
        <Route path="/orderplace" element={<Orderplace  />} />
    
        <Route path="/not" element={<Not/>}/>
        <Route path='*' element={<h1>This is error</h1>}/>
      </Routes>
      
    </div>
  )
}

export default App

