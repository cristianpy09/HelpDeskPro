import React from 'react'
import ListCard from '../ListCard'

export default function AgentDashboard() {
  return (
      <div className="flex flex-col justify-center items-center">
          <h1 className="mb-50">Gestion de tickets Agente</h1>
    
          <ListCard />
        </div>
  )
}
