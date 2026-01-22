import React from 'react'

const Card = ({user}) => {
  return (
    <div className='bg-white border-2 text-center  border-black-500 m-2 h-40 w-40'>
      <h1 className='text-2xl'>{user}</h1>
    </div>
  )
}

export default Card
