import React from 'react'
import myImg from './assets/myImg.webp'
import sleepyProfile from './assets/sleepyProfile.jpg'
import folderIcon from './assets/folder.png'
import graduateCapIcon from './assets/graduateCap.png'
import securityIcon from './assets/security.png'
import locationIcon from './assets/location.png'

function About() {
    return (
        <section className='max-w-6xl w-full m-auto px-5 sm:px-10 xl:px-0' id='about'>
            <span className='bg-black/10 rounded-full py-0.5 px-3 pb-1'>ABOUT</span>
            <h2 className='section-title'>Who I Am</h2>
            <span>A quick look at my background, studies, and what I build.</span>
            <span className='block mb-10'>Since I was in Grade 11, I have wanted to become a cybersecurity professional.</span>
            <div className='flex gap-5 flex-col xl:flex-row'>
                <div className='w-full xl:w-2/5 flex justify-end sm:justify-center xl:justify-end relative group'>
                    <div className='group relative'>
                        <img className='rounded-lg object-cover h-106 shadow-xl group-hover:-translate-y-1 transition group-hover:scale-101' src={myImg} alt="myImg" />
                        <div className='flex-center w-60 sm:w-fit gap-2 absolute bg-white/40 sm:bg-white bottom-95 backdrop-blur-lg sm:backdrop-blur-none sm:bottom-3 left-1/2 sm:left-3 -translate-x-1/2 sm:translate-none px-3 pt-0.5 pb-1 rounded-full transition group-hover:-translate-y-1'>
                            <img className='w-7 h-5' src={locationIcon} alt="location" />
                            <span>Phonm Penh, Cambodia</span>
                        </div>
                        <img className='absolute rounded-lg w-40 top-53 xs:top-38 left-0 xs:-left-20 rotate-7 group-hover:-translate-y-1 transition group-hover:scale-101' src={sleepyProfile} alt="sleepyProfile" />
                    </div>
                </div>
                <div className='w-full xl:w-3/5 flex flex-col gap-5'>
                    <div className='h-fit bg-white flex-col p-5 rounded-lg shadow-lg hover:-translate-y-1 transition'>
                        <div className='mb-4 rounded-full bg-black/10 py-0.5 px-3 w-fit'>ABOUT ME</div>
                        <h2 className='text-3xl sm:text-4xl card-title pb-2'>Building secure,</h2>
                        <h2 className='text-3xl sm:text-4xl card-title pb-2 -mt-2'>human-centric web</h2>
                        <h2 className='text-3xl sm:text-4xl card-title pb-2 -mt-2'>experiences.</h2>
                        <p className='mt-2 grow'>
                            Hi, I'm Sey. A third-year Computer Science student at the Royal University of Phnom Penh (RUPP) with a passion for web development, security, and creating impactful digital experiences. I focus on writing clean, efficient code to solve real-world problems. Currently exploring modern full-stack architectures and cybersecurity.
                        </p>
                    </div>
                    <div className='flex gap-5 flex-wrap sm:flex-nowrap'>
                        <div className='w-full xs:w-1/3 grow flex gap-2.5 p-5 bg-white rounded-lg flex-center shadow-lg hover:-translate-y-1 transition'>
                            <img className='w-10 h-8' src={graduateCapIcon} alt="graduateCap" />
                            <span className='font-semibold'>3rd</span>
                            <span>Years IT</span>
                        </div>
                        <div className='w-full sm:w-1/3 xs:-order-1 sm:order-2 flex gap-2.5 p-5 bg-white rounded-lg flex-center shadow-lg hover:-translate-y-1 transition'>
                            <img className='w-6 h-7' src={securityIcon} alt="security" />
                            <span>Full-Stack & Security</span>
                        </div>
                        <div className='w-full xs:w-1/3 grow flex sm:order-3 gap-2 p-5 bg-white rounded-lg flex-center shadow-lg hover:-translate-y-1 transition'>
                            <img className='w-6 h-5' src={folderIcon} alt="folder" />
                            <span className='font-semibold'>10+</span>
                            <span>Projects</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About