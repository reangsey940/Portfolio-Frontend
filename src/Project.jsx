import React from 'react'
import hayFarmHome from './assets/hayFarmHome.jpg'
import hayFarmShop from './assets/hayfarm.png'
import githubIcon from './assets/github.png'
import restaurant from './assets/restaurant.webp'
import coffeeShop from './assets/coffeeShop.png'
import coffeeMembers from './assets/coffeeMembers.png'
import certificate from './assets/certificate.jpg'
import checkIcon from './assets/check.png'
import { ExternalLink } from 'lucide-react'

function Project() {
    return (
        <section className='max-w-6xl m-auto mt-25 px-5 sm:px-10 xl:px-0' id='project'>
            <span className='bg-black/10 rounded-full py-0.5 px-3 pb-1'>PROJECTS</span>
            <h2 className='section-title'>My Selected Work</h2>
            <span>A curated showcase of my development and design projects.</span>
            <span className='block mb-10'>Real-world applications, interfaces, and experiments built to solve problems and sharpen my craft.</span>
            <div className='flex flex-col xl:flex-row gap-5'>
                <div className='w-full xl:w-1/2 flex flex-col justify-between bg-white rounded-lg shadow-lg p-5 hover:-translate-y-1 transition ease-in-out'>
                    <div className='text-center mb-5'>
                        <span className='bg-black/10 rounded-full py-0.5 px-3 pb-1'>FEATURED PROJECT</span>
                    </div>
                    <div className='flex flex-col md:flex-row xl:flex-col w-full xl:inline-block gap-5'>
                        <div className='group w-full h-full xs:h-full md:w-1/2 xl:w-131.5 xl:h-76.5 flex-center'>
                            <img className='top-16 object-cover sm:w-131.5 sm:h-76.5 rounded-lg block group-hover:hidden' src={hayFarmHome} alt="hayFarmHome" />
                            <img className='top-16 object-cover sm:w-131.5 sm:h-76.5 rounded-lg hidden group-hover:block' src={hayFarmShop} alt="hayFarmShop" />
                        </div>
                        <div className='w-full md:w-1/2 xl:w-full flex flex-col'>
                            <h5 className='text-xl card-title mt-4 mb-2'>HayFarm Frontend Web Design Project</h5>
                            <div className='grow'>
                                <p>This project was built after completing the HTML, CSS, and Bootstrap course at ANT Training Center.</p>
                                <p>It showcases a responsive online marketplace designed to support local farmers, complete with product filtering, modern card layouts, and mobile-friendly navigation.</p>
                            </div>
                            <div className='flex justify-between mt-5'>
                                <div className='flex gap-2'>
                                    <img className='w-6 h-6' src={githubIcon} alt="github" />
                                    <span>GitHub</span>
                                </div>
                                <a href="https://github.com/reangsey940/portfolio-group1" target='_blank'>View Code</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='w-full xl:w-1/2'>
                    <div className='flex flex-col gap-5'>
                        <div className='bg-white flex-col h-full rounded-lg shadow-lg p-5 flex gap-5 hover:-translate-y-1 transition ease-in-out'>
                            <div className='flex gap-5 flex-col sm:flex-row'>
                                <div className='w-full sm:w-1/2 xl:w-1/3'><img className='h-full rounded-lg object-cover' src={certificate} alt="certificate" /></div>
                                <div className='w-full sm:w-1/2 xl:w-2/3 flex flex-col'>
                                    <h5 className='text-xl card-title mb-2'>Certificate Of Course Completion</h5>
                                    <p className='grow'>This certificate was obtained after completing HTML5, CSS3, and Bootstrap at ANT Training Center in 29 May 2026.</p>
                                    <div className='flex xl:hidden justify-between mt-2'>
                                        <div className='flex items-center gap-2'>
                                            <img className='w-5 h-5 ' src={checkIcon} alt="check" />
                                            <a href='http://localhost:5173/src/assets/certificate.jpg?t=1797929511286' target='_blank'>View Certificate</a>
                                        </div>
                                        <div className='flex items-center gap-2'>
                                            <ExternalLink className='text-stone-500' size={22}></ExternalLink>
                                            <a className='hidden lg:block' href="https://http://training.antkh.com/" target='_blank'>ANT Training Center</a>
                                            <a className='block lg:hidden' href="https://http://training.antkh.com/" target='_blank'>ANT</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='hidden xl:flex justify-between'>
                                <div className='flex items-center gap-2'>
                                    <img className='w-5 h-5 ' src={checkIcon} alt="check" />
                                    <a href='http://localhost:5173/src/assets/certificate.jpg?t=1797929511286' target='_blank'>View Certificate</a>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <ExternalLink className='text-stone-500' size={22}></ExternalLink>
                                    <a href="https://http://training.antkh.com/" target='_blank'>ANT Training Center</a>
                                </div>
                            </div>
                        </div>
                        <div className='flex gap-5 flex-wrap sm:flex-nowrap'>
                            <div className='w-full sm:w-1/2 bg-white rounded-lg shadow-lg p-5 hover:-translate-y-1 transition ease-in-out'>
                                <div className='w-full max-h-80'>
                                    <img className='w-full h-full rounded-lg object-cover' src={restaurant} alt="restaurant" />
                                </div>
                                <h5 className='text-xl card-title mt-4 mb-2'>Restaurant Order Management System</h5>
                                <p>This project was built after completing the Java Swing JDBC at Rupp in second year.</p>
                                <div className='flex justify-between mt-5'>
                                    <div className='flex gap-2'>
                                        <img className='w-6 h-6 ' src={githubIcon} alt="github" />
                                        <span>GitHub</span>
                                    </div>
                                    <a href="https://github.com/reangsey940/JAVA-Restaurant-Project" target='_blank'>View Code</a>
                                </div>
                            </div>
                            <div className='w-full sm:w-1/2 flex flex-col justify-between bg-white rounded-lg shadow-lg p-5 hover:-translate-y-1 transition ease-in-out'>
                                <div className='group w-full h-full max-h-80 xl:w-58.5 xl:h-38'>
                                    <img className='top-5 w-full h-full rounded-lg block group-hover:hidden' src={coffeeShop} alt="coffeeShop" />
                                    <img className='top-5 w-full h-full rounded-lg hidden group-hover:block' src={coffeeMembers} alt="coffeeMember" />
                                </div>
                                <div>
                                    <h5 className='text-xl card-title mt-4 mb-2'>Coffee Shop Management System</h5>
                                    <p>This project was built after completing the Information System Analysis at Rupp.</p>
                                    <div className='flex justify-between mt-5'>
                                        <div className='flex gap-2'>
                                            <img className='w-6 h-6 ' src={githubIcon} alt="github" />
                                            <span>GitHub</span>
                                        </div>
                                        <a href="https://github.com/reangsey940/portfolio-group1" target='_blank'>View Code</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Project