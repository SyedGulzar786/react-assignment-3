import React from 'react'

const Tag = ({children}) => {
  return (
    <span className='bg-danger text-white p-2 rounded'>{children}</span>
  )
}

export default Tag