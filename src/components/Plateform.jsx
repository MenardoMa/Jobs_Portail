import React from 'react'
import PlateformCard from './PlateformCard';
import Links from './Links';
import { 
    Cpu, 
    TrendingUp,
    PenTool, 
    DollarSign, 
    Users, 
    ShoppingCart, 
    Headphones, 
    BarChart2, 
    ArrowRight,
} from 'lucide-react'




const Plateform = () => {

    
const plateforms = [
  {
    domain: "Informatique",
    total_offers: 6,
    icon: <Cpu size={20} stroke='#204d58' />, 
    bg: "bg-white"
  },
  {
    domain: "Marketing",
    total_offers: 4,
    icon: <TrendingUp size={20} stroke='#204d58' />,
    bg: "bg-white"
  },
  {
    domain: "Design",
    total_offers: 3,
    icon: <PenTool size={20} stroke='#204d58' />,
    bg: "bg-white"
  },
  {
    domain: "Finance",
    total_offers: 5,
    icon: <DollarSign size={20} stroke='#204d58' />,
    bg: "bg-white"
  },
  {
    domain: "Ressources Hu",
    total_offers: 2,
    icon: <Users size={20} stroke='#204d58' />,
    bg: "bg-white"
  },
  {
    domain: "Ventes",
    total_offers: 3,
    icon: <ShoppingCart size={20} stroke='#204d58' />,
    bg: "bg-white"
  },
  {
    domain: "Support",
    total_offers: 4,
    icon: <Headphones size={20} stroke='#204d58' />,
    bg: "bg-white"
  },
  {
    domain: "Data Science",
    total_offers: 5,
    icon: <BarChart2 size={20} stroke='#204d58' />,
    bg: "bg-white"
  }
];

  return (
    <section className='section bg-[#edf4f6]'>
        <div className="container">
            {/* HEADER */}
            <div className='mb-1 py-6 md:py-8 flex items-center justify-between'>
                <h2 className='text-2xl sm:text-3xl font-bold'>One plateform Many Solutions</h2>
                <span className='hidden lg:flex items-center gap-2'>
                    <Links path="#" label='See All Plateform' />
                    <ArrowRight size={20} className='hidden lg:block' />
                </span>
            </div>
            {/* CARD GRID */}
            <div className='grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-4'>
                {
                    plateforms.map((plateform, keys) => (
                        <PlateformCard 
                            key={keys}
                            domain={plateform.domain}
                            total_offers={plateform.total_offers}
                            icon={plateform.icon}
                            className={`${plateform.bg}`}
                        /> 
                    ))
                }
            </div>
        </div>
    </section>
  )
}

export default Plateform
