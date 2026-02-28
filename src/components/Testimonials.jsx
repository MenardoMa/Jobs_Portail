import React from 'react'
import { testimonials } from '../constant/data'
import TestimonialCard from './TestimonialCard'

const Testimonials = () => {
  return (
    <section className='section'>
        <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="container">
            <div className='grid gap-4 sm:gap-6 md:grid-cols-[0.5fr_1fr]'>
                {/* DESCRIPTION TEXT */}
                <div>
                    <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.3]'>Retours d’expérience des candidats recrutés</h2>   
                </div>
                {/* CONTENT GRID */}
                <div className='grid gap-4 sm:gap-6 lg:grid-cols-2'>
                    {
                        testimonials.map((testimonial) => (
                            <TestimonialCard
                                key={testimonial.id}
                                company_name={testimonial.company_name}
                                company_image={testimonial.company_image}
                                testimonial_message={testimonial.testimonial_message}
                                person={testimonial.person}
                            />
                        ))
                    }
                </div>
            </div>
        </div>
    </section>
  )
}

export default Testimonials
