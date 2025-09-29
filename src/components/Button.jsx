import React from 'react'

const Button = ({id,title,rightIcon ,leftIcon,containerClass, onClick}) => {
  return (
   <button id={id} className={`group relative z-10 w-fit 
   cursor-pointer overflow-hidden rounded-full  px-5
   py-3 text-black ${containerClass}`} onClick={onClick}>
    {leftIcon}
    <span className='relative incline-flex overflow-hidden
    font-general text-xs uppercase'><div>
      {title}</div></span>
      {rightIcon}

   </button>
  )
}

export default Button