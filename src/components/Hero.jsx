import React from 'react'
import Button from './Button'
import Links from './Links'
import { ArrowRight, MapPin, Search } from 'lucide-react'
import TrendingCard from './TrendingCard'
import { trendingJob } from '../constant/data'

const Hero = () => {
  return (
    <section className='section'>
        <div className="absolute top-0 z-[-2] h-screen w-screen bg-white bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"></div>
        <div className="container">
            {/* CONTENT BLOCK */}
            <div className='text-center pt-12 md:pt-16'>
                <h1 className='leading-relaxed text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-8 sm:leading-auto'>Get The Right Job <br /> You Deserve.</h1>
                <p className='text-gray-400 text-sm'>
                    <span className='font-medium'>1,80,570</span> Jobs listed here! Your dream jobs is waiting.
                </p>
                <div className='mt-5 sm:mt-10 hidden lg:block'>
                    <div className="h-auto w-auto md:border md:border-gray-200
                                    border-2 
                                    md:rounded-full w-max mx-auto overflow-hidden 
                                    p-1 flex flex-col md:flex-row items-center">

                        <div className="h-13 flex gap-1 items-center">
                            <input 
                                type="text" 
                                placeholder="Job title or Keyword" 
                                className="h-full px-3 outline-none font-semibold text-base"
                            />
                        </div>

                        <div className="h-13 flex gap-1 items-center">
                            <MapPin size={24} />
                            <input 
                                type="text" 
                                placeholder="New York, USA" 
                                className="h-full px-3 outline-none font-semibold text-base"
                            />
                            <Button 
                                label="Search" 
                                className="h-full bg-primary font-medium 
                                            px-5 rounded-full"
                            />
                        </div>
                    </div>
                </div>
            </div>
            {/* TREDING JOBS */}
            <div className='mt-10 md:mt-8'>
                 {/* HEADER */}
                <div className='mb-1 py-6 md:py-8 flex items-center justify-between'>
                    <h2 className='text-2xl sm:text-3xl font-bold'>Trending Jobs</h2>
                    <span className='hidden lg:flex items-center gap-2'>
                        <Links path="#" label='See All Jobs' />
                        <ArrowRight size={20} />
                    </span>
                </div>
                {/* CARD GRID */}
                <div className='grid gap-4 md:gap-6 md:grid-cols-3'>
                    {
                        trendingJob.map((trending) => (
                            <TrendingCard 
                                key={trending.id}
                                title={trending.title}
                                company={trending.company}
                                description={trending.description}
                                location={trending.location}
                                job_type={trending.job_type}
                                monthly={trending.monthly}
                                image={trending.image}
                                className={`${trending.bg}`}
                             /> 
                        ))
                    }
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero
