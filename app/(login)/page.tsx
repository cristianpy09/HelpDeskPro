import React from 'react'

export default function page() {
  return (
    <div className='bg-white flex justify-center items-center'>
      <section className='bg-gray-100 flex flex-col justify-center items-center mt-80 p-5 rounded-xl'>
        <h1>Login</h1>
        <form className='flex flex-col gap-3' action="">
          <label htmlFor="">User</label>
          <input className='bg-gray-200 border ' type="text" />
          <label htmlFor="">password</label>
          <input className='bg-gray-200 border ' type="text" />
          <button className='p-2 mt-3 bg-blue-300 rounded-2xl cursor-pointer'>Ingresar</button>
        </form>

      </section>
    </div>
  )
}
