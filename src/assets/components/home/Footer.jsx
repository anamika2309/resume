import React from 'react'
import logo from "../../logo.svg"; 
const Footer = () => {
  return (
    <>
     <footer className='bg-green-200 py-12 px-4 sm:px-6 lg:px-8 mt-40' >
                <div className='w-full max-w-7xl mx-auto'>
            
                    <div className="flex flex-wrap justify-between gap-y-12 lg:gap-x-8">
            
                        <div className="w-full md:w-[45%] lg:w-[35%] flex flex-col items-center md:items-start text-center md:text-left">
                            <a href="">
                             <img src={logo} alt="logo" className="h-11 w-auto" />
                            
                            </a>
                    
                            <p className='text-sm text-black mt-6 max-w-sm leading-relaxed'>
                              
                            </p>
                        </div>
            
                        <div className="w-full md:w-[45%] lg:w-[15%] flex flex-col items-center md:items-start text-center md:text-left">
                            <h3 className='text-sm text-black font-medium'>Product</h3>
                            <div className="flex flex-col gap-2 mt-6">
                                <a href="#" className='text-sm text-black hover:text-green-600 transition-colors'>Home</a>
                                <a href="#" className='text-sm text-black hover:text-green-600 transition-colors'>About</a>
                                <a href="#" className='text-sm text-black hover:text-green-600 transition-colors'>Portfolio</a>
                                <a href="#" className='text-sm text-black hover:text-green-600 transition-colors'>Contact</a>
                                <a href="#" className='text-sm text-black hover:text-green-600 transition-colors'>FAQ</a>
                            </div>
                        </div>
            
                        <div className="w-full md:w-[45%] lg:w-[15%] flex flex-col items-center md:items-start text-center md:text-left">
                            <h3 className='text-sm text-black font-medium'>Social Links</h3>
                            <div className="flex flex-col gap-2 mt-6">
                                <a href="#" className='text-sm text-black hover:text-green-600 transition-colors'>Twitter</a>
                                <a href="#" className='text-sm text-black hover:text-green-600 transition-colors'>Instagram</a>
                                <a href="#" className='text-sm text-black hover:text-green-600 transition-colors'>Youtube</a>
                                <a href="#" className='text-sm text-black hover:text-green-600 transition-colors'>Linkedin</a>
                            </div>
                        </div>
            
                        
            
                    </div>
            
    
            
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
     
                        <div className="flex items-center gap-6">
                            <a href='#' className='text-xs text-black hover:text-black transition-colors'>Terms & Conditions</a>
                            <div className='w-px h-4 bg-black/20'></div>
                            <a href='#' className='text-xs text-black hover:text-black transition-colors'>Privacy Policy</a>
                        </div>
                    </div>
                </div>
            </footer>
     <style>{`
                @import url("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");
            
                * {
                    font-family: "Poppins", sans-serif;
                }
            `}</style>
    
    </>
  )
}

export default Footer