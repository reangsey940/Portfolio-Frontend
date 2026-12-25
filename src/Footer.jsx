import React from 'react'
import githubIcon from './assets/github.png'
import linkedinIcon from './assets/linkedin.webp'
import mailIcon from './assets/mail.webp'
import telegramIcon from './assets/telegram.png'
import { ArrowUp } from 'lucide-react'

function Footer() {
    return (
        <footer>
            <div className='w-full h-[0.2px] bg-[#4B7F8C]/20'></div>
            <div className='max-w-6xl m-auto px-5 sm:px-10 xl:px-0'>
                <div className='flex gap-0 lg:gap-10 py-5 flex-wrap lg:flex-nowrap'>
                    <div className='w-full lg:w-5/10 xl:w-1/3'>
                        <h3 className='section-title'>
                            ˚♫Reangsey.˚
                        </h3>
                        <p className='mb-5'>Third-Year Computer Science student at RUPP building clean, secure, and scalable website and web application.</p>
                        <div className='bg-white rounded-full pt-0.5 pb-1 flex-center w-fit px-4 gap-1.5 mb-5 border border-black/20'>
                            <div className='available w-2 h-2 bg-[#4B7F8C] rounded-full'></div>
                            <span className='text-xs hidden sm:block'>AVAILABLE FOR INTERNSHIPS & COLLABORATIONS</span>
                            <span className='text-xs block sm:hidden'>AVAILABLE FOR INTERNSHIPS</span>
                        </div>
                    </div>
                    <div className='w-full sm:w-[calc(50%-20px)] lg:w-2/10 xl:w-1/3 pt-0 pb-5 lg:py-5 flex-center'>
                        <div className='w-full xl:w-1/2 h-fit'>
                            <h4 className='text-lg card-title mb-5 mt-0'>NAVIGATION</h4>
                            <div className='flex gap-8 sm:gap-0 sm:justify-between'>
                                <div className='xl:w-1/2'>
                                    <ul className='flex flex-col gap-4'>
                                        <li><a href="#home" className='hover:card-title hover:font-semibold block w-fit hover:-translate-y-0.5 transition ease-in-out'>Home</a></li>
                                        <li><a href="#skill" className='hover:card-title hover:font-semibold block w-fit hover:-translate-y-0.5 transition ease-in-out'>Skill</a></li>
                                        <li><a href="#cv" className='hover:card-title hover:font-semibold block w-fit hover:-translate-y-0.5 transition ease-in-out'>CV</a></li>
                                    </ul>
                                </div>
                                <div className='w-1/2'>
                                    <ul className='flex flex-col gap-4'>
                                        <li><a href="#about" className='hover:card-title hover:font-semibold block w-fit hover:-translate-y-0.5 transition ease-in-out'>About</a></li>
                                        <li><a href="#project" className='hover:card-title hover:font-semibold block w-fit hover:-translate-y-0.5 transition ease-in-out'>Project</a></li>
                                        <li><a href="#contact" className='hover:card-title hover:font-semibold block w-fit hover:-translate-y-0.5 transition ease-in-out'>Contact</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='w-full sm:w-[calc(50%-20px)] lg:w-3/10 xl:w-1/3 sm:pl-10 lg:pl-0 flex flex-col items-start xl:items-start pt-0 pb-5 lg:py-5'>
                        <h4 className='text-lg card-title mb-5 mt-4'>CONNECT ME</h4>
                        <div className='flex gap-5'>
                            <a href='#' className='floating-slow-footer flex-center w-12 h-11 border border-black/20 p-2 rounded-lg shadow-lg hover:-translate-y-0.5 transition ease-in-out'>
                                <img className='w-7 h-7' src={githubIcon} alt="github" />
                            </a>
                            <a href='#' className='floating-delayed-footer flex-center w-12 h-11 border border-black/20 p-2 rounded-lg shadow-lg hover:-translate-y-0.5 transition ease-in-out'>
                                <img className='w-8 h-8' src={linkedinIcon} alt="linkedin" />
                            </a>
                            <a href='#' className='floating-slow-footer flex-center w-12 h-11 border border-black/20 p-2 rounded-lg shadow-lg hover:-translate-y-0.5 transition ease-in-out'>
                                <img className='w-8 h-8' src={mailIcon} alt="mail" />
                            </a>
                            <a href='#' className='floating-delayed-footer flex-center w-12 h-11 border border-black/20 p-2 rounded-lg shadow-lg hover:-translate-y-0.5 transition ease-in-out'>
                                <img className='w-7 h-7' src={telegramIcon} alt="mail" />
                            </a>
                        </div>
                        <a href='#' className='card-title mt-5 block w-fit hover:-translate-y-0.5 transition ease-in-out'>reangsey940@gmail.com</a>
                        <a href='#' className='card-title mt-3 block w-fit hover:-translate-y-0.5 transition ease-in-out'>linkedin.com/in/reangsey07</a>
                    </div>
                </div>
                <div className='w-full h-[0.2px] bg-[#4B7F8C]/20'></div>
                <div className='py-7 flex-wrap sm:flex-nowrap flex justify-between items-center'>
                    <div className='w-full sm:w-fit'>
                        <span>&copy; {new Date().getFullYear()} Leam Rithreangsey. Built with React & Tailwind CSS</span>
                    </div>
                    <div className='w-full sm:w-fit flex justify-end'>
                        <a href='#home' className='bg-white rounded-full mt-5 sm:mt-0 pt-0.5 pb-1 flex-center w-fit px-4 gap-1.5 border border-black/20'>
                            <span className='text-xs'>Back to Top</span>
                            <ArrowUp width={13} height={20}></ArrowUp>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer