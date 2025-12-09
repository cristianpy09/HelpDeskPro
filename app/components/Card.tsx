import React from 'react'
import Button from './Button'
import Badge from './Badge'
import mongoose from 'mongoose'

type CardProps={
  title:string,
  prioridad?:string
  fechaCreacion?: string
  descripcion?:string
  status?:"open" | "in_progress" | "resolved" | "closed"
}


export default function Card({title,prioridad,fechaCreacion,descripcion,status}:CardProps) {


  return (
    <div className='bg-gray-200 w-80 p-5 h-auto rounded-2xl relative'>
        <div className='absolute top-2 right-2 '>
        <Badge status={status} />
        </div>
        
        <h1>{title}</h1>
        <h3>{prioridad}</h3>
        <h3>{descripcion}</h3>
        <h3>{fechaCreacion}</h3>
        <Button/>

    </div>
  )
}
