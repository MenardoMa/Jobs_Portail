import React, {useRef, useEffect} from 'react'
import { navItems } from '../constant/data'
import Links from './Links'
import Button from './Button'
import { Menu } from 'lucide-react'

const Header = () => {

  const headerRef = useRef(false)

  useEffect(() => {

    const headerSliderIn = function(){
        if(this.scrollY > 50){
            headerRef.current.classList.add('active')
        }else{
            headerRef.current.classList.remove('active')
        }
    }

    window.addEventListener('scroll', headerSliderIn)

    return () => {
        window.removeEventListener('scroll', headerSliderIn)
    }

  }, []);


  return (
    <header ref={headerRef} className='fixed top-0 left-0 w-full z-50'>
        <nav className='container py-3 flex items-center justify-between'>
            {/* LOGO */}
            <a href="" className='font-Google font-semibold text-xl italic'>Deserve</a>
            {/* NAV LINK */}
            <ul className='items-center gap-10 hidden lg:flex'>
                {
                    navItems.map((item) => (
                        <li key={item.id} className='text-gray-500 font-light text-sm'>
                            <Links path={item.path} label={item.label} clasName={`${item.active ? 'text-[#003b4e]' : ''} hover:text-[#003b4e] transition-all duration-300`} />
                        </li>
                    ))
                }
            </ul>
            {/* BUTTON */}
            <div className='flex items-center space-x-3 lg:space-x-0'>
                <Button label='Register Now' className='hidden md:block bg-primary font-medium px-5 py-2 sm:px-6 sm:py-3 rounded-full' />
                <Menu className='lg:hidden cursor-pointer text-[#003b4e]' />
            </div>
        </nav>
    </header>
  )
}

export default Header
