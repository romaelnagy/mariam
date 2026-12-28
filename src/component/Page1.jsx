import React from 'react'
import Heading from './Heading'
import { Lightbulb, Heart, Users } from 'lucide-react'

const Page1 = () => {
    return (
        <>
        
        <div className="p-5 text-white bg-indigo-600 text-center ">Page1</div>
         <div className='text-center p-7'>
            <Heading size="big" >Our Core Values</Heading>
         </div>
         <div className='grid grid-cols-3 '>
            <div className='bg-[#EAD1FE] p-7 rounded-lg '>
             <Lightbulb size={22}  className='bg-white rounded-full p-0.5 mb-4'/>   
            <Heading size="small">Purpose-driven</Heading>
            <p className='text-lg'>we believe that undrstnding <br /> people is the key to creting <br /> positive change in organization, <br />communities, and around the world.</p>
         </div>
             <div className='bg-[#EAD1FE] p-7 mx-5 rounded-lg'>
                <Heart size={22} className='bg-white rounded-full p-0.5 mb-4'/>
            <Heading size="small">Inclusive</Heading>
            <p className='text-lg'>we 're committed to building <br /> product and a company <br /> culture that are accessible and  <br />euitable for everyone,</p>
         </div>
          <div className='bg-[#EAD1FE] p-7  rounded-lg'>
            <Users size={22} className='bg-white rounded-full p-0.5 mb-4' />
            <Heading size="small">Collaborative</Heading>
            <p className='text-lg'>We believe the best outcomes <br /> happen when teams work <br /> together, sharing insights and <br /> expertise to solve complex</p>
         </div>
         </div>

        <div className="p-5 text-white bg-green-800  text-center text-black ">Page2</div>
        </>
    )
}

export default Page1