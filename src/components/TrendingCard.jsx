import { CheckCircle2Icon, Monitor, Tag } from 'lucide-react'
import React from 'react'
import Button from './Button'

const TrendingCard = ({ title, className, company, description, location, job_type, monthly, image }) => {
  return (
    <div className={`${className} rounded-lg relative`}>
        <div className='p-4 md:p-5 relative'>
            <div className='hidden md:block absolute right-7 top-4 h-10 w-10 overflow-hidden border border-zinc-200 rounded-sm bg-white flex items-center justify-center'>
                <img 
                    src={image}
                    height={40}
                    width={40}
                    className='h-auto w-full object-cover'  
                    alt={company} 
                    loading='lazy' 
                />
            </div>
            <h3 className='text-[#073848] font-medium text-base font-Google'>{title}</h3>
            <p className='text-sm font-medium pt-2 text-[#073848] flex items-center gap-2'>
                <span>{company}</span>
                <CheckCircle2Icon 
                    size={20} 
                    fill="#0e71ee"
                    stroke="#FFF"
                />
            </p>
            <p className='mt-4 text-base'>{description}</p>
            <div className='flex items-baseline gap-1'>
                <h4 className='font-Google mt-4 flex items-center'> <Tag className='mr-1' size={17} /> {location}</h4>,
                <h4 className='font-Google mt-4 text-sm flex items-center'><Monitor className='mr-1' size={17} /> {job_type}</h4>
            </div>
            <div className='mt-4 flex items-center justify-between'>
                <div className='grid'>
                    <h3 className='font-Google mb-0 text-2xl font-bold'>${monthly}</h3>
                    <p className='text-sm'>Mois</p>
                </div>
                <Button label='Appliquez' className='font-medium px-5 py-2 sm:px-6 sm:py-3 rounded-full cursor-pointer border border-gray-400 hover:border-zinc-50 hover:bg-[#d6fc64] transition-all duration-300' />
            </div>
        </div>
    </div>
  )
}

export default TrendingCard
