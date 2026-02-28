import React from 'react'
import Button from './Button'

const Cta = () => {
  return (
//     <section className="section pt-5">
//     <div className="container">
//         <div className="relative w-full min-h-[400px] bg-[#024751] 
//                         flex flex-col items-center justify-center 
//                         gap-4 sm:gap-6 p-8 sm:p-14 lg:p-25 
//                         text-center rounded-3xl mx-auto overflow-hidden">

//         {/* Background grid subtil */}
//         <div
//             className="absolute inset-0 z-0"
//             style={{
//             backgroundImage: `
//                 linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
//                 linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)
//             `,
//             backgroundSize: '14px 24px',
//             }}
//         />

//       {/* Content */}
//       <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-6">
//         <h2 className="text-4xl md:text-5xl lg:text-6xl max-w-xl font-extrabold text-white leading-tight">
//           Lancez votre projet dès maintenant
//         </h2>

//         <p className="text-base text-zinc-300 max-w-xl">
//           Rejoignez-nous dès aujourd’hui et transformez votre façon de travailler 
//           avec une solution simple, rapide et efficace.
//         </p>

//         <Button 
//           label="Rejoignez-nous"
//           className="bg-primary font-medium px-5 py-2 
//                      sm:px-6 sm:py-3 rounded-full 
//                      border border-transparent
//                      w-max hover:bg-transparent hover:text-white 
//                      hover:border-gray-500 
//                      transition-colors duration-300"
//         />
//       </div>

//     </div>
//   </div>
//     </section>
    <section className="section pt-5">
        <div className="container">
            <div className="relative w-full min-h-[400px] bg-[#024751] 
                            flex flex-col items-center justify-center 
                            gap-4 sm:gap-6 p-8 sm:p-14 lg:p-25 
                            text-center rounded-3xl mx-auto overflow-hidden">

            {/* Background grid + radial mask, subtil et légèrement blanc */}
            <div
                className="absolute inset-0 z-0"
                style={{
                backgroundImage: `
                    linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
                `,
                backgroundSize: '14px 24px',
                WebkitMaskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, #000 70%, transparent 110%)',
                maskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, #000 70%, transparent 110%)',
                maskRepeat: 'no-repeat',
                maskPosition: 'center',
                maskSize: 'cover',
                }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-6">
                <h2 className="text-4xl md:text-5xl lg:text-6xl max-w-xl font-extrabold text-white leading-tight">
                Lancez votre projet dès maintenant .
                </h2>

                <p className="text-base text-zinc-300 max-w-xl text-center">
                Rejoignez-nous dès aujourd’hui et transformez votre façon de travailler 
                avec une solution simple, rapide et efficace.
                </p>

                <Button 
                label="Rejoignez-nous"
                className="bg-primary font-medium px-5 py-2 
                            sm:px-6 sm:py-3 rounded-full 
                            border border-transparent
                            w-max hover:bg-transparent hover:text-white 
                            hover:border-gray-500 
                            transition-colors duration-300"
                />
            </div>

            </div>
        </div>
    </section>
  )
}

export default Cta
