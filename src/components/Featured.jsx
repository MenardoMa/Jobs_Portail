import React from 'react'
import { featuredItems } from '../constant/data'
import TrendingCard from './TrendingCard'
import Button from './Button'

const Featured = () => {
  return (
    <section className='section'>
        <div className='container'>
            {/* HEADER */}
            <div className='mb-1 py-6 md:py-8 flex items-center justify-between'>
                <h2 className='text-2xl sm:text-3xl font-bold'>Trending Jobs</h2>
            </div>
            {/* CARD GRID */}
            <div className='grid gap-4 md:gap-6 md:grid-cols-3'>
                {
                    featuredItems.map((featured) => (
                        <TrendingCard 
                            key={featured.id}
                            title={featured.title}
                            company={featured.company}
                            description={featured.description}
                            location={featured.location}
                            job_type={featured.job_type}
                            monthly={featured.monthly}
                            image={featured.image}
                            className={`${featured.bg} border border-zinc-200 shadow-xs`}
                        />
                    ))
                }
            </div>
            <div className='mt-8 sm:mt-10 w-full flex items-center justify-center'>
                <Button label='Find More Jobs' className='font-medium px-5 py-2 sm:px-6 sm:py-3 rounded-full cursor-pointer bg-[#d6fc64] hover:bg-transparent border border-zinc-50 hover:border-zinc-300 transition-all duration-300' />
            </div>
        </div>
    </section>
  )
}

export default Featured
