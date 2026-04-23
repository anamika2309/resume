import React from 'react'
import Banner from '../assets/components/home/banner'
import Hero from '../assets/components/home/Hero'
import Feature from '../assets/components/home/Feature'
import Testimonial from '../assets/components/home/Testimonial'
import { CallToAction } from '../assets/components/home/CallToAction'
import Footer from '../assets/components/home/Footer'

const Home = () => {
    return (
        <div>
        <Banner />
        <Hero />
        <Feature />
        <Testimonial />
        <CallToAction />
        <Footer />
        </div>
    )
}
export default Home