import React from 'react'
import { LoaderCircle, Braces } from 'lucide-react'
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
import CircularProgress from './component/CircularProgress'

function Skill() {
    return (
        <section className='max-w-6xl m-auto mt-25' id='skill'>
            <div className='flex mb-10'>
                <div className='w-4/5'>
                    <span className='bg-black/10 rounded-full py-0.5 px-3 pb-1'>SKILL</span>
                    <h2 className='text-5xl my-4 font-semibold'>Expertise</h2>
                    <span>From building clean interfaces with React and Tailwind to working with databases and secure code, </span>
                    <span className='block mb-10'>I combine thoughtful UI/UX design with reliable DevOps workflows to bring ideas to life.</span>
                </div>
                <div className='w-1/5'>
                    <div className="flex justify-end">
                        <div className='bg-white flex flex-col w-100 px-5 py-4 rounded-lg shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <div className="flex items-center justify-between">
                                <span className='text-4xl font-semibold bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7] bg-clip-text text-transparent'>90%</span>
                                <CircularProgress percentage={90} size={30} strokeWidth={4} />
                            </div>
                            <span className='block mt-3'>Tech Alignment</span>
                            <div className='flex justify-end'>
                                <span className='border border-black/10 rounded-full py-0.5 px-3 pb-1 mt-3 w-24'>Full-Stack</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex gap-5'>
                <div className="w-1/2 flex flex-col gap-7 bg-white rounded-lg p-5 pb-7 shadow-lg hover:-translate-y-1 transition ease-in-out">
                    <h3 className='text-4xl font-semibold mb-7'>Creative UI & UX</h3>
                    <div className='flex'>
                        <div className='w-1/5 h-full'></div>
                        <div className='w-4/5 h-full flex justify-end items-end'>
                            <img className='rounded-lg h-80 w-100' src={UXUI} alt="uxui" />
                        </div>
                        {/* <div className='w-4/5 h-full flex justify-end items-end'>
                            <img className='rounded-lg' src={UXUI} alt="uxui" />
                        </div> */}
                    </div>
                </div>
                <div className="w-1/2 bg-white rounded-lg p-5 pb-7 shadow-lg hover:-translate-y-1 transition ease-in-out">
                    <h3 className='text-4xl font-semibold mb-7'>Web Development</h3>
                    <div className='flex'>
                        <div className='w-2/5 flex-center'>
                            <Braces size={150} className='text-blue-950'></Braces>
                        </div>
                        <div className='w-3/5'>
                            <div className='flex flex-wrap gap-5'>
                                <div className='flex gap-2 rounded-full shadow-lg bg-stone-100 px-4 py-1.5 w-28 hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={reactIcon} alt="reacticon" />
                                    <span>React.js</span>
                                </div>
                                <div className='flex gap-2 rounded-full shadow-lg bg-stone-100 px-4 py-1.5 w-28 hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={vueIcon} alt="vue" />
                                    <span>Vue.js</span>
                                </div>
                                <div className='flex gap-2 rounded-full shadow-lg bg-stone-100 px-4 py-1.5 w-33 hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={jsIcon} alt="js" className='rounded-xs' />
                                    <span>JavaScript</span>
                                </div>
                                <div className='flex gap-2 rounded-full shadow-lg bg-stone-100 px-4 py-1.5 w-34 hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={tsIcon} alt="ts" />
                                    <span>TypeScript</span>
                                </div>
                                <div className='flex gap-2 rounded-full shadow-lg bg-stone-100 px-4 py-1.5 w-27 hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={htmlIcon} alt="html" />
                                    <span>HTML</span>
                                </div>
                                <div className='flex gap-2 rounded-full shadow-lg bg-stone-100 px-4 py-1.5 w-25 hover:-translate-y-1 transition ease-in-out'>
                                    <img sizes='10' src={cssIcon} alt="css" />
                                    <span>CSS</span>
                                </div>
                                <div className='flex gap-2 rounded-full shadow-lg bg-stone-100 px-4 py-1.5 w-37 hover:-translate-y-1 transition ease-in-out'>
                                    <img className='w-6 h-6 rounded-xs' src={tailwindIcon} alt="tailwindIcon" />
                                    <span>Tailwind css</span>
                                </div>
                                <div className='flex gap-2 rounded-full shadow-lg bg-stone-100 px-4 py-1.5 w-36 hover:-translate-y-1 transition ease-in-out'>
                                    <img className='w-6 h-6' src={nextIcon} alt="nextjs" />
                                    <span>Next.js</span>
                                </div>
                                <div className='flex gap-2 rounded-full shadow-lg bg-stone-100 px-4 py-1.5 w-34 hover:-translate-y-1 transition ease-in-out'>
                                    <img className='w-10 h-5' src={mysqlIcon} alt="mysql" />
                                    <span>My SQL</span>
                                </div>
                                <div className='flex gap-2 rounded-full shadow-lg bg-stone-100 px-4 py-1.5 w-34 hover:-translate-y-1 transition ease-in-out'>
                                    <img className='w-6 h-6 rounded-xs' src={mongodbIcon} alt="mongodb" />
                                    <span>MongoDB</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex gap-5 mt-5'>
                <div className='w-1/2 bg-white rounded-lg p-5 shadow-lg hover:-translate-y-1 transition ease-in-out'>
                    <h3 className='text-4xl mb-7 font-semibold'>Backend & Flow</h3>
                    <div className='flex justify-between items-center mb-4'>
                        <div className='flex items-center gap-4'>
                            <img className='w-10 h-6 ' src={nodeIcon} alt="nodejs" />
                            <span>Node.js</span>
                        </div>
                        <div className='w-40 h-1.5 rounded-full bg-black/10 mt-3'>
                            <div className='w-9/10 h-1.5 rounded-full bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7]'></div>
                        </div>
                    </div>
                    <div className='flex justify-between items-center mb-4'>
                        <div className='flex items-center gap-4'>
                            <img className='w-6 h-6 ' src={springbootIcon} alt="nodejs" />
                            <span>Spring Boot</span>
                        </div>
                        <div className='w-40 h-1.5 rounded-full bg-black/10 mt-3'>
                            <div className='w-7/10 h-1.5 rounded-full bg-linear-to-r from-[#5B97B8] via-[#5CB5B9] to-[#68CEB7]'></div>
                        </div>
                    </div>
                    <div className='flex justify-between items-center mb-4'>
                        <div className='flex items-center gap-4'>
                            <img className='w-10 h-6 ' src={aspNETIcon} alt="nodejs" />
                            <span>ASP.NET</span>
                        </div>
                        <div className='w-40 h-1.5 rounded-full bg-black/10 mt-3'>
                            <div className='w-8/10 h-1.5 rounded-full bg-linear-to-r from-emerald-500 to-emerald-300'></div>
                        </div>
                    </div>
                    <div className='flex justify-between items-center mb-4'>
                        <div className='flex items-center gap-4'>
                            <img className='w-6 h-6 ' src={pythonIcon} alt="nodejs" />
                            <span>Python</span>
                        </div>
                        <div className='w-40 h-1.5 rounded-full bg-black/10 mt-3'>
                            <div className='w-6/10 h-1.5 rounded-full bg-linear-to-r from-emerald-500 to-emerald-300'></div>
                        </div>
                    </div>
                    <div className='flex justify-between items-center mb-4'>
                        <div className='flex items-center gap-4'>
                            <img className='w-6 h-6 ' src={phpIcon} alt="nodejs" />
                            <span>PHP</span>
                        </div>
                        <div className='w-40 h-1.5 rounded-full bg-black/10 mt-3'>
                            <div className='w-7/10 h-1.5 rounded-full bg-linear-to-r from-emerald-500 to-emerald-300'></div>
                        </div>
                    </div>
                    <div className='flex justify-between items-center'>
                        <div className='flex items-center gap-4'>
                            <img className='w-6 h-6 ' src={laravelIcon} alt="nodejs" />
                            <span>laravel</span>
                        </div>
                        <div className='w-40 h-1.5 rounded-full bg-black/10 mt-3'>
                            <div className='w-6/10 h-1.5 rounded-full bg-linear-to-r from-emerald-500 to-emerald-300'></div>
                        </div>
                    </div>
                </div>
                <div className='w-1/2 bg-white p-5 rounded-lg shadow-lg hover:-translate-y-1 transition ease-in-out'>
                    <h3 className='text-4xl mb-7 font-semibold'>WorkFlows & DevOps</h3>
                    <div className='flex justify-end'>
                        <img className='h-57 object-cover rounded-lg' src={devOps} alt="devOps" />
                    </div>
                </div>
            </div>
            <div className='bg-white mt-5 rounded-lg shadow-lg hover:-translate-y-1 transition ease-in-out'>
                <div className='pt-5'>
                    <h3 className='text-4xl font-semibold text-center'>DevOps</h3>
                </div>
                <div className='flex p-10 px-20 gap-20'>
                    <div className="w-full flex-col flex gap-5">
                        <div className='flex gap-3 bg-stone-100 py-1 px-3 rounded-full shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <img className='w-6 h-6' src={gitIcon} alt="git" />
                            <span>Git</span>
                        </div>
                        <div className='flex gap-3 bg-stone-100 py-1 px-3 rounded-full shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <img className='w-6 h-6' src={cicdIcon} alt="cicd" />
                            <span>CI/CD</span>
                        </div>
                    </div>
                    <div className="w-full flex-col flex gap-5">
                        <div className='flex gap-3 bg-stone-100 py-1 px-3 rounded-full shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <img className='w-6 h-6' src={dockerIcon} alt="git" />
                            <span>Docker</span>
                        </div>
                        <div className='flex gap-3 bg-stone-100 py-1 px-3 rounded-full shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <img className='w-6 h-6' src={kubernetesIcon} alt="cicd" />
                            <span>kubernetes</span>
                        </div>
                    </div>
                    <div className="w-full flex-col flex gap-5">
                        <div className='flex gap-3 bg-stone-100 py-1 px-3 rounded-full shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <img className='w-6 h-6' src={linuxIcon} alt="git" />
                            <span>Linux</span>
                        </div>
                        <div className='flex gap-3 bg-stone-100 py-1 px-3 rounded-full shadow-lg hover:-translate-y-1 transition ease-in-out'>
                            <img className='w-6 h-6' src={terraformIcon} alt="cicd" />
                            <span>Terraform</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skill