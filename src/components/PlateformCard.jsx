import React from 'react'
import { ChevronRight } from 'lucide-react'

const PlateformCard = ({domain, total_offers, icon, className}) => {
  return (
    <div className={`${className} group rounded-full hover:bg-[#003c51] hover:text-white transition-all duration-300`}>
        <div className="p-4 grid grid-cols-[0.4fr_1fr_0.4fr] items-center gap-2">
            <div className="flex justify-center items-center">
                <div className='bg-zinc-100 w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden flex items-center justify-center group-hover:bg-[#d8fe60] transition-all duration-300'>
                    {icon}
                </div>
            </div>
            <div className="flex flex-col justify-center">
                <h3 className="text-lg font-semibold font-Google">{domain}</h3>
                <p className="text-sm  group-hover:text-white transition-all duration-300">{total_offers} offres disponibles</p>
            </div>
            <div className="flex justify-center items-center">
                <ChevronRight />
            </div>
        </div>
    </div>
  )
}

export default PlateformCard
