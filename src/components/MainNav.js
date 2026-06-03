import React from 'react'
import Link from 'next/link'

const MainNav = () => {
  return (
    <div className="flex gap-4">
        <Link href='/mainLayout/home'>Home</Link>
        <Link href='/mainLayout/about'>About</Link>
        <Link href='/mainLayout/contact'>Contact</Link>
        <Link href='/mainLayout/products'>Products</Link>
    </div>
  )
}

export default  MainNav
