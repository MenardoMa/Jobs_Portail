import React from 'react'
import Button from './Button'
import { Briefcase, Bell, MessageCircle, Send, BarChart3 } from "lucide-react";

const advantages = [
  {
        id: 1,
        title: "Offres personnalisées",
        description: "Accédez à des offres d’emploi réellement adaptées à votre profil, vos compétences et vos ambitions professionnelles.",
        icon: <Briefcase />
  },
  {
        id: 2,
        title: "Alertes intelligentes",
        description: "Recevez des notifications ciblées dès qu’une opportunité correspondant à vos critères est publiée sur la plateforme.",
        icon: <Bell />
  },
  {
        id: 3,
        title: "Contact direct",
        description: "Échangez facilement avec les recruteurs et posez vos questions sans intermédiaire pour gagner du temps.",
        icon: <MessageCircle />
  },
  {
        id: 4,
        title: "Candidature rapide",
        description: "Postulez en quelques clics grâce à un processus simple, rapide et optimisé pour votre efficacité.",
        icon: <Send />
  },
  {
        id: 5,
        title: "Suivi simplifié",
        description: "Suivez l’évolution de vos candidatures et gardez une vision claire de vos démarches en temps réel.",
        icon: <BarChart3 />
  }
];

const Most = () => {
  return (
    <section className='section'>
        <div className='container grid gap-8 lg:gap-20 relative'>
            <div className="absolute top-0 -z-10 h-full w-full bg-white">
                <div className="absolute bottom-auto left-auto right-0 top-0 
                            h-[500px] w-[500px] 
                            -translate-x-[30%] translate-y-[20%] 
                            rounded-full 
                            bg-[rgba(173,109,244,0.3)] 
                            opacity-50 
                            blur-[80px]">
                </div>
            </div>

            <div className='text-center md:text-left grid gap-3 sm:gap-5'>
                <h2 className='text-3xl sm:text-4xl md:text-5xl leading-[1.3] font-bold'>Pourquoi rejoindre notre application Job Portail pour booster votre carrière.</h2>
                <p className='text-sm text-gray-400'>
                    Accédez rapidement à des offres adaptées à votre profil, recevez des alertes personnalisées 
                    et échangez directement avec des recruteurs. Notre application simplifie votre recherche
                    d’emploi et vous aide à trouver plus vite l’opportunité qui correspond à vos ambitions.
                </p>
                <Button label='Rejoignez-nous dès aujourd’hui' className='mx-auto md:mx-0 bg-primary font-medium px-5 py-2 border border-gray-100 sm:px-6 sm:py-3 rounded-full w-max hover:bg-transparent transition-colors duration-300' />
            </div>
            <div className='grid gap-6 sm:gap-10 md:grid-cols-2 md:gap-15 lg:gap-20'>
                <div className='w-full h-full overflow-hidden border border-gray-50 rounded-2xl card-wrapper flex'>
                    <div className="card-content flex items-center justify-center overflow-hidden">
                        <img 
                            src="images/clay-banks-POzx_amnWJw-unsplash.jpg" 
                            alt="Branding Deserve" 
                            className='h-auto w-full object-cover'
                        />
                    </div>
                </div>
                <div className='grid gap-3 sm:gap-4'>
                    {
                        advantages.map((avantage) =>(
                            <div key={avantage.id} className=' md:flex gap-4 p-4'>
                                <div className='mb-3 md:mb-0'>{avantage.icon}</div>
                                <div>
                                    <h3 className='text-[#073848] font-medium text-base font-Google mb-2'>{avantage.title}</h3>
                                    <p className='text-sm text-gray-400'>{avantage.description}</p>
                                </div>
                            </div>
                        ))
                    }
                    <Button label='Rejoignez-nous gratuitement' className='bg-[#43464c] text-zinc-50 font-medium px-5 py-2 sm:px-6 sm:py-3 rounded-full w-max cursor-pointer hover:scale-95 transition-all duration-300' />
                </div>
            </div>
        </div>
    </section>
  )
}

export default Most
