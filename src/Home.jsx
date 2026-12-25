import React from 'react'
import standardPic from './assets/picWhiteBg.webp'
import backgroundProfile from './assets/bgProfile.webp'
import underLine from './assets/underline.png'
import reactIcon from './assets/reactIcon.png'
import linuxIcon from "./assets/linux.png"
import jsIcon from './assets/js.png'
import tsIcon from './assets/typescript.png'
import htmlIcon from './assets/html.png'
import cssIcon from './assets/css-3.png'
import tailwindIcon from './assets/tailwindcss.jpg'
import nodeIcon from './assets/nodeIcon.png'
import checkIcon from './assets/check.png'
import bagIcon from './assets/bag.png'
import serverIcon from './assets/server.png'
import nextIcon from './assets/nextjs-logo-png-svg.png'
import mongodbIcon from './assets/mongodb.png'

function Home() {
    const badges = [
        { src: mongodbIcon, alt: 'mongodb', label: 'MongoDB', cls: 'w-5 h-5 rounded-xs' },
        { src: nodeIcon, alt: 'node', label: 'Node.js', cls: 'w-5 h-5' },
        { src: nextIcon, alt: 'next', label: 'Next.js', cls: 'w-5 h-5' },
        { src: reactIcon, alt: 'react', label: 'React', cls: 'w-5 h-5' },
        { src: tsIcon, alt: 'ts', label: 'Typescript', cls: 'w-5 h-5 rounded-xs' },
        { src: jsIcon, alt: 'js', label: 'Javascript', cls: 'w-5 h-5 rounded-xs' },
        { src: tailwindIcon, alt: 'tailwind', label: 'Tailwind', cls: 'w-5 h-5' },
        { src: cssIcon, alt: 'css', label: 'CSS', cls: 'w-5 h-5' },
        { src: htmlIcon, alt: 'html', label: 'HTML', cls: 'w-5 h-5' },
    ];
    return (
        <section className='flex-center max-w-6xl m-auto min-h-screen relative' id='home'>
            <div className='flex-center w-full flex-col xl:flex-row'>
                <div className='w-full px-5 sm:px-0 sm:max-w-xl mt-30 sm:mt-35 xl:mt-0 mb-30 sm:mb-40 xl:mb-0 flex-col flex justify-center'>
                    <div className='bg-white rounded-full pt-0.5 pb-1 flex-center w-fit px-4 gap-1.5 mb-5 border border-black/20'>
                        <div className='available w-2 h-2 bg-[#4B7F8C] rounded-full'></div>
                        <span className='text-xs'>AVAILABLE FOR PROJECTS</span>
                    </div>
                    <div className='bg-linear-to-r from-[#4B7F8C] via-[#3A6572] to-[#2B4E59] bg-clip-text text-transparent'>
                        <div className='flex gap-3'>
                            <h1 className='text-5xl font-semibold text-black/50 text-sec-responsive'>Hi, I'm </h1>
                            <h1 className='text-5xl font-semibold bg-clip-text text-transparent text-sec-responsive'>Leam</h1>
                        </div>
                        <div className='relative h-fit'>
                            <h1 className='text-5xl font-semibold mb-6 z-100 bg-clip-text text-transparent text-sec-responsive'>Rithreangsey.</h1>
                            <img className='w-90 -z-10 absolute -bottom-7.5 -left-5' src={underLine} alt="bg profile" />
                        </div>
                    </div>
                    <h3 className='font-semibold mb-4'>Creative Full-Stack Web Developer</h3>
                    <p>I am currently a third-year Computer Science student and have gained a lot of knowledge in this field</p>
                    <div className='mt-7 flex gap-5'>
                        <a href="#contact">
                            <button className='bg-linear-to-r from-black/90 to-black/70 hover:from-black/80 hover:to-black/60 active:from-black/70 active:to-black/50 text-white px-4 py-2 rounded-md cursor-pointer hover:-translate-y-0.5 transition ease-in-out'>Let's Talk</button>
                        </a>
                        <a href="#project">
                            <button className='btn-style-border hover:-translate-y-0.5 transition ease-in-out'>View My Work</button>
                        </a>
                    </div>
                    <div className="relative mt-10 w-full max-w-full overflow-hidden pb-3 mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                        <div className="flex w-max animate-[marquee-right_24s_linear_infinite] hover:paused">
                            {[0, 1].map((copy) => (
                                <div key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1}>
                                    {badges.map((b) => (
                                        <div
                                            key={`${copy}-${b.label}`}
                                            className="flex shrink-0 items-center gap-2.5 rounded-lg border border-stone-300 bg-white/50 px-3 pt-1.5 pb-2 shadow-md"
                                        >
                                            <img className={b.cls} src={b.src} alt={b.alt} />
                                            <span className="whitespace-nowrap">{b.label}</span>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='profile @container flex w-full px-5 sm:px-0 sm:max-w-xl mb-70 xl:mb-0  justify-center relative'>
                    <img className='-z-1 absolute -top-20 w-[calc(120cqw)] sm:w-120' src={backgroundProfile} alt="bg-profile" />
                    <div className='profile-card relative group w-[calc(55cqw)] h-fit sm:w-60 sm:h-79.5 transition ease-in-out hover:-translate-y-1 p-1'>
                        <img className='profile-img rounded-lg object-cover group-hover:scale-101 transition ease-in-out' src={standardPic} alt="standardPic" />
                        <div className="contact hidden sm:block">
                            <div className="wrapper">
                                <a href="https://www.facebook.com/share/1CShGrhP66/" target="_blank"><i class="fa-brands fa-facebook"></i></a>
                                <a href="https://t.me/Reangsey07" target='_blank'><i class="fa-brands fa-telegram"></i></a>
                                <a href="https://m.me/rithreangsey.leam" target='_blank'><i class="fa-brands fa-facebook-messenger"></i></a>
                                <a href="https://www.instagram.com/rithreangseyleam" target='_blank'><i class="fa-brands fa-instagram"></i></a>
                            </div>
                        </div>
                        <div className="contact block sm:hidden w-20! h-18! left-[calc(55cqw/2)]! -translate-x-1/2 bottom-5!">
                            <div className="wrapper gap-1!">
                                <div className='face-tele flex flex-col gap-1'>
                                    <a href="https://www.facebook.com/share/1CShGrhP66/" target="_blank"><i class="fa-brands fa-facebook text-[#1877F2]!"></i></a>
                                    <a href="https://t.me/Reangsey07" target='_blank'><i class="fa-brands fa-telegram text-[#26A5E4]!"></i></a>
                                </div>
                                <div className='mess-instar flex flex-col gap-1'>
                                    <a href="https://m.me/rithreangsey.leam" target='_blank'><i class="fa-brands fa-facebook-messenger text-[#00B2FF]!"></i></a>
                                    <a href="https://www.instagram.com/rithreangseyleam" target='_blank'><i class="fa-brands fa-instagram text-[#E4405F]!"></i></a>
                                </div>
                            </div>
                        </div>
                        <div className='border-animation w-30 h-144 bg-black/20 absolute'></div>
                    </div>
                    <div className='floating-slow flex-center gap-2 px-2 pt-1 pb-1.5 backdrop-blur-xs bg-white/50 shadow-lg rounded-md absolute left-20 -top-13'>
                        <img className='w-4 h-4' src={checkIcon} alt="check" />
                        <span className='block'>+5 Completed Projects</span>
                    </div>
                    <div className='floating-delayed hidden sm:flex-center gap-2 px-2 pt-1 pb-1.5 backdrop-blur-xs bg-white/50 shadow-lg rounded-md absolute right-8 top-8'>
                        <img className='w-5 h-4' src={bagIcon} alt="bag" />
                        <span className='block'>3rd Year IT Student</span>
                    </div>
                    <div className='floating-delayed hidden sm:flex-center gap-2 px-2 pt-1 pb-1.5 backdrop-blur-xs bg-white/50 shadow-lg rounded-md absolute right-15.5 top-20'>
                        <img className='w-5 h-6' src={serverIcon} alt="server" />
                        <span className='block'>Full-Stack Dev</span>
                    </div>
                    <div className='floating-slow hidden sm:flex gap-3 px-2 pt-1.5 pb-2 backdrop-blur-xs bg-white/50 shadow-lg rounded-md absolute right-23.5 -bottom-15'>
                        <img className='w-6 h-6' src={reactIcon} alt="react" />
                        <img className='w-6 h-6 rounded-xs' src={jsIcon} alt="js" />
                        <img className='w-6 h-6' src={linuxIcon} alt="next" />
                    </div>
                    {/* ===================================================*/}
                    <div className='floating-delayed flex-center sm:hidden gap-2 px-2 pt-1 pb-1.5 backdrop-blur-xs bg-white/50 shadow-lg rounded-md absolute left-[calc(100cqw/2+183/2)] -bottom-28'>
                        <img className='w-5 h-4' src={bagIcon} alt="bag" />
                        <span className='block'>3rd Year IT Student</span>
                    </div>
                    <div className='floating-slow flex-center sm:hidden gap-2 px-2 pt-1 pb-1.5 backdrop-blur-xs bg-white/50 shadow-lg rounded-md absolute left-10 -bottom-15'>
                        <img className='w-5 h-6' src={serverIcon} alt="server" />
                        <span className='block'>Full-Stack Dev</span>
                    </div>
                    <div className='floating-slow flex sm:hidden gap-3 px-2 pt-1.5 pb-2 backdrop-blur-xs bg-white/50 shadow-lg rounded-md absolute right-10 -bottom-15'>
                        <img className='w-5 h-5' src={reactIcon} alt="react" />
                        <img className='w-5 h-5 rounded-xs' src={jsIcon} alt="js" />
                        <img className='w-5 h-5' src={linuxIcon} alt="next" />
                    </div>
                </div>
            </div>
            <div className="absolute z-10 flex flex-col items-center gap-1.5 text-slate-400 bottom-15">
                <div className="flex h-7 w-4 items-start justify-center rounded-full border border-slate-400 p-1">
                    <span className="h-1.5 w-0.5 animate-bounce rounded-full bg-slate-500" />
                </div>
                <span className="text-xs font-medium tracking-wide">Scroll down</span>
            </div>
        </section>
    )
}

export default Home