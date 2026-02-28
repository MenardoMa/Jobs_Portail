import React from 'react'

const TestimonialCard = ({ company_name, company_image, testimonial_message, person}) => {
  return (
    <div className='relative p-4 sm:p-6 border bg-white border-zinc-200 rounded-lg shadow-sm overflow-hidden'>
        <div className='grid gap-3.5 relative'>
            <div className='absolute -bottom-15 right-6 text-gray-200 text-9xl italic'>"</div>
            {/* HEADER */}
            <div className='flex items-center gap-3'>
                <div className='overflow-hidden h-8 w-8 rounded-sm border border-zinc-200'>
                    <img 
                        src={company_image}
                        alt={company_name} 
                        className='h-auto w-full object-cover'
                    />
                </div>
                <h3 className='font-Google font-bold text-lg text-[#003b4e]'>{company_name}</h3>
            </div>
            <p className='text-gray-500 text-base'> 
                <span className='text-lg text-[#003b4e] italic'>"</span> 
                {testimonial_message}
                <span className='text-lg text-[#003b4e] italic'>"</span> 
            </p>
            {/* AUTHOR */}
            <div className='flex items-center gap-4'>
                {/* AUTHOR IMAGE */}
                <div className='relative h-12 w-12 overflow-hidden rounded-full shrink-0'> 
                    <img src={person.image} alt={person.name} className='object-cover h-auto w-full' />
                </div>
                {/* AUTHOR INFO */}
                <div>
                    <h3 className='font-Google font-medium text-base text-[#003b4e]'>{person.name}</h3>
                    <p className='text-gray-500 text-sm font-medium'>{person.position}</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default TestimonialCard
