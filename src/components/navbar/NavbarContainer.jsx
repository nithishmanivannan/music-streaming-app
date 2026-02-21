import React from 'react'
import Logo from './Logo'
import Menu from './Menu'

const NavbarContainer = () => {
  return (
    <header className='shadow-md h-[70px] w-[100%] bg-slate-800 sticky z-10 top-0'>
        <article className='w-[90%] m-auto h-[100%] flex items-center justify-between  '>
            <Logo/>
            <Menu/>
        </article>
    </header>
  )
}

export default NavbarContainer