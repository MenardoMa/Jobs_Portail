import React from 'react'
import { footerItems } from '../constant/data'
import Links from './Links'

const Footer = () => {
  return (
    <footer className="bg-gray-100">
        <div className='container'>
            <div className='grid gap-5 sm:gap-6 py-8 sm:py-12'>
                <div className='grid gap-4 sm:gap-6 sm:grid-cols-3 md:grid-cols-5 items-start justify-center'>
                    <div>
                        <h1 className='lg:mb-4'>Deserve</h1>
                        <p className='text-sm text-gray-400'>
                            une plateforme intuitive qui connecte les talents aux meilleures opportunités.
                             Trouvez un emploi, publiez des offres et simplifiez vos recrutements en quelques clics.
                        </p>
                    </div>
                        {
                            footerItems.map((items, keys) =>  (
                                <ul key={items.id} className='grid gap-1.5'>
                                    <p className='font-medium text-black text-lg'>{items.title}</p>
                                    {
                                        items.links.map((item, keyItem) => (
                                            <Links 
                                                key={keyItem} 
                                                label={item} 
                                                path={`#${item}`}
                                                clasName='text-gray-500 font-light text-sm text-[#003b4e] hover:text-[#024751] transition-all duration-300'
                                            />
                                        ))
                                    }
                                </ul>
                            ))
                        }
                </div>
                <div className='border-t border-gray-200'>
                    <p className="text-gray-500 font-light text-sm mt-6">
                        &copy; {new Date().getFullYear()} Deserve. Tous droits réservés.
                    </p>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer
