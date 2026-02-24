import React from 'react'
import Logo from './Logo'
import Menu from './Menu'

const NavbarContainer = () => {
  return <section className='bg-slate-700  h-[70px]'>
    <article className='h-[100%] w-[90%] m-auto flex items-center justify-between'>
        <Logo/>
        <Menu/>
    </article>
    </section>
}

export default NavbarContainer