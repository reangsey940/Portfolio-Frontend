import React from 'react'
import { Braces } from 'lucide-react'
// import UXUI from './assets/UXUI.jpg'
// import UXUI from './assets/UXUInew.webp'
import UXUI from './assets/UXUI-light.webp'
import reactIcon from './assets/reactIcon.png'
import vueIcon from './assets/vueIcon.png'
import jsIcon from './assets/js.png'
import tsIcon from './assets/typescript.png'
import htmlIcon from './assets/html.png'
import cssIcon from './assets/css-3.png'
import tailwindIcon from './assets/tailwindcss.jpg'
import nextIcon from './assets/nextjs-logo-png-svg.png'
import mysqlIcon from './assets/MySQL-Logo.png'
import mongodbIcon from './assets/mongodb.png'
import nodeIcon from './assets/Node.js_logo.png'
import springbootIcon from './assets/Spring_Boot.png'
import aspNETIcon from './assets/aspNET.png'
import pythonIcon from './assets/Python-logo-notext.png'
import phpIcon from './assets/phpnet_logo.png'
import laravelIcon from './assets/laravel.png'
import devOps from "./assets/devOps.webp"
import gitIcon from "./assets/git.png"
import dockerIcon from "./assets/docker.png"
import cicdIcon from "./assets/cicd.png"
import kubernetesIcon from "./assets/Kubernetes.png"
import terraformIcon from "./assets/Terraform.png"
import linuxIcon from "./assets/linux.png"
import rocketIcon from './assets/rocketIcon.png'
import CircularProgress from './component/CircularProgress'
import pencilRuler from './assets/pencil&ruler.png'
import server from './assets/server.png'
import monitor from './assets/monitor.png'
import devOpsIcon from './assets/devOpsIcon.webp'
import devOpsImage from './assets/devOpsImage.webp'
import devOpsIconBelow from './assets/devOpsIconBelow.png'
import cornerArrow from './assets/cornerArrow.png'
import serverBlackIcon from './assets/serverBlackIcon.png'
import serverWhiteIcon from './assets/serverWhiteIcon.png'


function Skill() {
    return (
        <section className='max-w-6xl w-full m-auto mt-25 px-5 sm:px-10 xl:px-0' id='skill'>
            <div className='flex justify-between flex-col sm:flex-row mb-5 xs-mb-0'>
                <div className='w-full sm:w-3/5'>
                    <span className='bg-black/10 rounded-full py-0.5 px-3 pb-1'>SKILL</span>
                    <h2 className='section-title'>Expertise</h2>
                    <span>From building clean interfaces with React and Tailwind to working with databases and secure code, </span>
                    <span className='block mb-10'>I combine thoughtful UI/UX design with reliable DevOps workflows to bring ideas to life.</span>
                </div>
                <div className='w-full sm:w-1/5'>
                    <div className="w-full flex justify-end">
                        <div className='bg-white flex flex-col w-full sm:w-100 px-5 py-4 rounded-lg shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <div className="flex gap-3 items-center justify-between">
                                <span className='text-3xl sm:text-4xl font-semibold bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] bg-clip-text text-transparent'>90%</span>
                                <CircularProgress percentage={85} size={30} strokeWidth={4} />
                            </div>
                            <span className='block mt-3'>Tech Alignment</span>
                            <div className='flex justify-end'>
                                <span className='border border-black/10 rounded-full py-0.5 px-3 pb-1 mt-3 w-fit'>Full-Stack</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex gap-5 flex-col'>
                <div className='flex gap-5 flex-wrap xl:flex-nowrap'>
                    <div className='w-full xl:w-1/3  flex flex-col justify-between bg-white rounded-lg shadow-lg hover:-translate-y-1 transition ease-in-out p-5'>
                        <div className='flex gap-5 items-center flex-col sm:flex-row'>
                            <div className='flex-center border h-13 border-black/10 p-3 rounded-lg shadow-lg'>
                                <img className='w-8 h-8' src={pencilRuler} alt="pencil&Ruler" />
                            </div>
                            <div>
                                <h3 className='text-3xl card-title mb-5 xs:mb-2'>Creative UI & UX</h3>
                                <span>Design Systems & Prototyping</span>
                            </div>
                        </div>
                        <div className='py-8 xl:py-35 flex-center'>
                            <img className='w-82.75 transition hover:-translate-y-1 hover:scale-101 ease-in-out' src={UXUI} alt="UxUi" />
                        </div>
                        <span className='border w-fit border-black/10 rounded-full py-0.5 px-3 pb-1'>Component-driven design</span>
                    </div>
                    <div className='w-full md:w-[calc(50%-10px)] xl:w-1/3 flex gap-5 flex-col'>
                        <div className='bg-white rounded-lg shadow-lg hover:-translate-y-1 transition ease-in-out p-5'>
                            <div className='flex gap-4 items-center flex-col sm:flex-row'>
                                <div className='flex-center border h-13 border-black/10 p-2 rounded-lg shadow-lg'>
                                    <img className='w-10 h-10' src={monitor} alt="pencil&Ruler" />
                                </div>
                                <div>
                                    <h3 className='text-3xl card-title mb-5 xs:mb-2'>Web Development</h3>
                                    <span>Frontend & Full-Stack Apps</span>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-5 py-8'>
                                <div className='flex gap-2 border border-black/10 rounded-full shadow-lg px-4 py-1.5 w-fit hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={reactIcon} alt="reacticon" />
                                    <span>React.js</span>
                                </div>
                                <div className='flex gap-2 border border-black/10 rounded-full shadow-lg px-4 py-1.5 w-fit hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={vueIcon} alt="vue" />
                                    <span>Vue.js</span>
                                </div>
                                <div className='flex gap-2 border border-black/10 rounded-full shadow-lg px-4 py-1.5 w-fit hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={jsIcon} alt="js" className='rounded-xs' />
                                    <span>JavaScript</span>
                                </div>
                                <div className='flex gap-2 border border-black/10 rounded-full shadow-lg px-4 py-1.5 w-fit hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={tsIcon} alt="ts" />
                                    <span>TypeScript</span>
                                </div>
                                <div className='flex gap-2 border border-black/10 rounded-full shadow-lg px-4 py-1.5 w-fit hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={htmlIcon} alt="html" />
                                    <span>HTML</span>
                                </div>
                                <div className='flex gap-2 border border-black/10 rounded-full shadow-lg px-4 py-1.5 w-fit hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={cssIcon} alt="css" />
                                    <span>CSS</span>
                                </div>
                                <div className='flex gap-2 border border-black/10 rounded-full shadow-lg px-4 py-1.5 w-fit hover:-translate-y-1 transition ease-in-out'>
                                    <img className='w-6 h-6 rounded-xs' src={tailwindIcon} alt="tailwindIcon" />
                                    <span>Tailwind css</span>
                                </div>
                                <div className='flex gap-2 border border-black/10 rounded-full shadow-lg px-4 py-1.5 w-fit hover:-translate-y-1 transition ease-in-out'>
                                    <img className='w-6 h-6' src={nextIcon} alt="nextjs" />
                                    <span>Next.js</span>
                                </div>
                                <div className='flex gap-2 border border-black/10 rounded-full shadow-lg px-4 py-1.5 w-fit hover:-translate-y-1 transition ease-in-out'>
                                    <img className='w-10 h-5' src={mysqlIcon} alt="mysql" />
                                    <span>My SQL</span>
                                </div>
                                <div className='flex gap-2 border border-black/10 rounded-full shadow-lg px-4 py-1.5 w-fit hover:-translate-y-1 transition ease-in-out'>
                                    <img className='w-6 h-6 rounded-xs' src={mongodbIcon} alt="mongodb" />
                                    <span>MongoDB</span>
                                </div>
                            </div>
                            <span className='w-fit border border-black/10 rounded-full py-0.5 px-3 pb-1'>Frontend & Backend Languages</span>
                        </div>
                        <div className='flex flex-col justify-between bg-white rounded-lg shadow-lg hover:-translate-y-1 transition ease-in-out p-5'>
                            <div className='flex gap-4 items-center flex-col sm:flex-row'>
                                <div className='flex-center border h-13 border-black/10 p-1 rounded-lg shadow-lg'>
                                    <img className='w-12 h-15' src={devOpsIcon} alt="pencil&Ruler" />
                                </div>
                                <div>
                                    <h3 className='text-3xl card-title'>DevOps</h3>
                                    <span>CI/CD, Docker, Git & Automation</span>
                                </div>
                            </div>
                            <div className='py-8 flex-center'>
                                <img className='w-82.25 rounded-lg transition hover:-translate-y-1 hover:scale-101 ease-in-out' src={devOpsImage} alt="devOps" />
                            </div>
                            <span className='w-fit border border-black/10 rounded-full py-0.5 px-3 pb-1'>CI/CD & Cloud Orchestration</span>
                        </div>
                    </div>
                    <div className='w-full md:w-[calc(50%-10px)] xl:w-1/3 flex flex-col justify-between bg-white rounded-lg shadow-lg hover:-translate-y-1 transition ease-in-out p-5'>
                        <div className='flex gap-5 items-center flex-col sm:flex-row'>
                            <div className='flex-center border h-13 border-black/10 p-3 rounded-lg shadow-lg'>
                                <img className='w-8 h-12' src={server} alt="server" />
                            </div>
                            <div>
                                <h3 className='text-3xl card-title mb-5 xs:mb-2'>Backend & Flow</h3>
                                <span>APIs, Backend Languages & Logic</span>
                            </div>
                        </div>
                        <div className='py-8'>
                            <div className='relative flex gap-4 hover:-translate-y-1 transition ease-in-out mb-20'>
                                <div className='flex-center w-15 h-13 border border-black/20 p-2 rounded-lg shadow-lg'>
                                    <img className='w-12 h-6' src={nodeIcon} alt="node" />
                                </div>
                                <div className='w-full flex flex-col gap-3'>
                                    <div className='flex justify-between'>
                                        <span className='block w-fit border border-black/20 rounded-lg px-2 bg-stone-100'>Node.js</span>
                                        <span className='block font-semibold bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] bg-clip-text text-transparent'>92%</span>
                                    </div>
                                    <div className='rounded-full relative'>
                                        <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                        <div className='w-100/108 h-2 rounded-full shadow-md bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                                    </div>
                                </div>
                                <img className='absolute w-15 h-15 top-11.5 left-15 z-0' src={cornerArrow} alt="arrow" />
                                <div className='absolute items-center left-27 top-17.5 flex gap-3 rounded-full border border-black/20 px-3 py-0.5'>
                                    <img className='w-4 h-5' src={serverWhiteIcon} alt="server" />
                                    <span className='text-black/50 hidden lg:block'><small>Database/ Microservice</small></span>
                                    <span className='text-black/50 hidden sm:block lg:hidden'><small>Database/Microservice</small></span>
                                    <span className='text-black/50 block sm:hidden'><small>Database</small></span>
                                </div>
                            </div>
                            <div className='relative flex gap-4 mt-10 hover:-translate-y-1 transition ease-in-out mb-20'>
                                <div className='flex-center w-15 h-13 border border-black/20 p-2 rounded-lg shadow-lg'>
                                    <img className='w-12 h-8' src={springbootIcon} alt="springboot" />
                                </div>
                                <div className='w-full flex flex-col gap-3'>
                                    <div className='flex justify-between'>
                                        <span className='block w-fit border border-black/20 rounded-lg px-2 bg-stone-100'>Spring Boot</span>
                                        <span className='block font-semibold bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] bg-clip-text text-transparent'>90%</span>
                                    </div>
                                    <div className='rounded-full relative'>
                                        <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                        <div className='w-100/110 h-2 rounded-full shadow-md bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                                    </div>
                                </div>
                                <img className='absolute w-15 h-15 top-11.5 left-15 z-0' src={cornerArrow} alt="arrow" />
                                <div className='absolute items-center left-27 top-17.5 flex gap-3 rounded-full border border-black/20 px-3 py-0.5'>
                                    <img className='w-4 h-5' src={serverWhiteIcon} alt="server" />
                                    <span className='text-black/50 hidden lg:block'><small>REST APIs & Microservices</small></span>
                                    <span className='text-black/50 block lg:hidden'><small>REST APIs</small></span>
                                </div>
                            </div>
                            <div className='flex gap-4 mt-10 hover:-translate-y-1 transition ease-in-out'>
                                <div className='flex-center w-15 h-13 border border-black/20 p-2 rounded-lg shadow-lg'>
                                    <img className='w-12 h-7' src={aspNETIcon} alt="node" />
                                </div>
                                <div className='w-full flex flex-col gap-3'>
                                    <div className='flex justify-between'>
                                        <span className='block w-fit border border-black/20 rounded-lg px-2 bg-stone-100'>ASP.NET</span>
                                        <span className='block font-semibold bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] bg-clip-text text-transparent'>82%</span>
                                    </div>
                                    <div className='rounded-full relative'>
                                        <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                        <div className='w-100/118 h-2 rounded-full shadow-md bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                                    </div>
                                </div>
                            </div>
                            <div className='flex gap-4 mt-10 hover:-translate-y-1 transition ease-in-out'>
                                <div className='flex-center w-15 h-13 border border-black/20 p-2 rounded-lg shadow-lg'>
                                    <img className='w-12 h-8' src={pythonIcon} alt="node" />
                                </div>
                                <div className='w-full flex flex-col gap-3'>
                                    <div className='flex justify-between'>
                                        <span className='block w-fit border border-black/20 rounded-lg px-2 bg-stone-100'>Python</span>
                                        <span className='block font-semibold bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] bg-clip-text text-transparent'>80%</span>
                                    </div>
                                    <div className='rounded-full relative'>
                                        <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                        <div className='w-100/120 h-2 rounded-full shadow-md bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                                    </div>
                                </div>
                            </div>
                            <div className='flex gap-4 mt-10 hover:-translate-y-1 transition ease-in-out'>
                                <div className='flex-center w-15 h-13 border border-black/20 p-2 rounded-lg shadow-lg'>
                                    <img className='w-12 h-8' src={phpIcon} alt="node" />
                                </div>
                                <div className='w-full flex flex-col gap-3'>
                                    <div className='flex justify-between'>
                                        <span className='block w-fit border border-black/20 rounded-lg px-2 bg-stone-100'>PHP</span>
                                        <span className='block font-semibold bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] bg-clip-text text-transparent'>78%</span>
                                    </div>
                                    <div className='rounded-full relative'>
                                        <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                        <div className='w-100/122 h-2 rounded-full shadow-md bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                                    </div>
                                </div>
                            </div>
                            <div className='flex gap-4 mt-10 hover:-translate-y-1 transition ease-in-out'>
                                <div className='flex-center w-15 h-13 border border-black/20 p-2 rounded-lg shadow-lg'>
                                    <img className='w-12 h-8' src={laravelIcon} alt="node" />
                                </div>
                                <div className='w-full flex flex-col gap-3'>
                                    <div className='flex justify-between'>
                                        <span className='block w-fit border border-black/20 rounded-lg px-2 bg-stone-100'>Laravel</span>
                                        <span className='block font-semibold bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] bg-clip-text text-transparent'>84%</span>
                                    </div>
                                    <div className='rounded-full relative'>
                                        <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                        <div className='w-100/116 h-2 rounded-full shadow-md bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <span className='w-fit block border border-black/10 rounded-full py-0.5 px-3 pb-1'>Scalable APIs & Architecture</span>
                    </div>
                </div>
                <div className='flex gap-5 flex-col bg-white p-5 rounded-lg shadow-lg hover:-translate-y-1 transition ease-in-out'>
                    <div className='flex flex-col xs:flex-row gap-5 items-center mb-2'>
                        <div className='flex-center border h-13 border-black/10 p-2 rounded-lg shadow-lg'>
                            <img className='w-10 h-10' src={devOpsIconBelow} alt="pencil&Ruler" />
                        </div>
                        <div>
                            <h3 className='text-3xl card-title mb-5 xs:mb-2'>DevOps & Infrastructure Tools</h3>
                            <span>Build, Ship, Infrastructure, Orchestration, Cloud & Automation</span>
                        </div>
                    </div>
                    <div className='flex gap-5 flex-row-reverse flex-wrap xl:flex-nowrap'>
                        <div className='w-full md:w-1/3 md:order-2 grow  flex border items-center border-black/20 rounded-lg justify-between py-2 px-5 shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <div className='flex gap-3 items-center'>
                                <img className='w-8 h-8' src={gitIcon} alt="git" />
                                <span>Git</span>
                            </div>
                            <div className='w-20 xs:w-30 rounded-full relative'>
                                <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                <div className='w-100/110 h-2 rounded-full bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                            </div>
                        </div>
                        <div className='w-full md:w-1/3 grow flex border items-center border-black/20 rounded-lg justify-between py-2 px-5 shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <div className='flex gap-3 items-center'>
                                <img className='w-8 h-8' src={dockerIcon} alt="git" />
                                <span>Docker</span>
                            </div>
                            <div className='w-20 xs:w-30 rounded-full relative'>
                                <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                <div className='w-100/125 h-2 rounded-full bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                            </div>
                        </div>
                        <div className='w-1/3 grow md:order-2 flex border items-center border-black/20 rounded-lg justify-between py-2 px-5 shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <div className='flex gap-3 items-center'>
                                <img className='w-8 h-8' src={linuxIcon} alt="git" />
                                <span>Linux</span>
                            </div>
                            <div className='w-20 xs:w-30 rounded-full relative'>
                                <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                <div className='w-100/115 h-2 rounded-full bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                            </div>
                        </div>
                    </div>
                    <div className='flex gap-5 flex-wrap xl:flex-nowrap'>
                        <div className='w-1/3 grow flex border items-center border-black/20 rounded-lg justify-between py-2 px-5 shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <div className='flex gap-3 items-center'>
                                <img className='w-7 h-8' src={rocketIcon} alt="git" />
                                <span>CI/CD</span>
                            </div>
                            <div className='w-20 xs:w-30 rounded-full relative'>
                                <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                <div className='w-100/130 h-2 rounded-full bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                            </div>
                        </div>
                        <div className='w-full md:w-1/3 grow flex border items-center border-black/20 rounded-lg justify-between py-2 px-5 shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <div className='flex gap-3 items-center'>
                                <img className='w-8 h-8' src={kubernetesIcon} alt="git" />
                                <span>Kubernetes</span>
                            </div>
                            <div className='w-20 xs:w-30 rounded-full relative'>
                                <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                <div className='w-100/135 h-2 rounded-full bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                            </div>
                        </div>
                        <div className='w-1/3 grow flex border items-center border-black/20 rounded-lg justify-between py-2 px-5 shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <div className='flex gap-3 items-center'>
                                <img className='w-8 h-8' src={terraformIcon} alt="git" />
                                <span>Terraform</span>
                            </div>
                            <div className='w-20 xs:w-30 rounded-full relative'>
                                <div className='w-full h-2 rounded-full bg-stone-100'></div>
                                <div className='w-100/140 h-2 rounded-full bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] absolute top-0'></div>
                            </div>
                        </div>
                    </div>
                    <span className='w-fit block border border-black/10 rounded-full py-0.5 px-3 pb-1'>Automated pipelines & IaC</span>
                </div>
            </div>
        </section>
    )
}

export default Skill