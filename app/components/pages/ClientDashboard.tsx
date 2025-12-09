import React from 'react'
import ListCard from '../ListCard'

export default function ClientDashboard() {
  return (
     <div className="flex flex-col justify-center items-center">
         <h1 className="mb-50">Gestion de tickets Cliente</h1>
   
         <ListCard />
       </div>
  )
}
