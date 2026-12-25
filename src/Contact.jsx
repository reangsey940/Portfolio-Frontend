import React from 'react'
import { MailSend, MapPinHouse } from 'lucide-react'
import locationIcon from './assets/location.png'
import linkedinIcon from './assets/linkedin.webp'
import mailIcon from './assets/mail.webp'

function Contact() {
    return (
        <section className='max-w-6xl m-auto mt-25 mb-25 px-5 sm:px-10 xl:px-0' id='contact'>
            <span className='bg-black/10 rounded-full py-0.5 px-3 pb-1'>CONTACT</span>
            <h2 className='section-title'>Get In Touch</h2>
            <span>Have a web project, security question, or collaboration in mind?</span>
            <span className='mb-10 block'>Send a message or reach out directly.</span>
            <div className='flex flex-wrap md:flex-nowrap justify-center gap-5'>
                <div className='w-full lg:w-2/5 xl:w-2/5 flex flex-col gap-5'>
                    <div className='bg-white rounded-lg shadow-lg p-5 hover:-translate-y-1 transition ease-in-out'>
                        <h3 className='text-3xl sm:text-4xl card-title'>
                            Let's Work
                        </h3>
                        <h3 className='text-3xl sm:text-4xl mb-2 sm:mb-5.5 pb-2 card-title'>
                            Together!
                        </h3>
                        <span>feel free to reach out for</span>
                        <br />
                        <span>collaboration, project inquiries, or</span>
                        <br />
                        <span>just to say hi</span>
                    </div>
                    <div className='bg-white rounded-lg shadow-lg p-5 flex items-center gap-3 hover:-translate-y-1 transition ease-in-out'>
                        <img className='w-7 h-7' src={mailIcon} alt="mail" />
                        <span>reangsey940@gmail.com</span>
                    </div>
                    <div className='bg-white rounded-lg shadow-lg p-5 flex items-center gap-3 hover:-translate-y-1 transition ease-in-out'>
                        <img className='w-7.5 h-7.5' src={linkedinIcon} alt="linkedin" />
                        <span>linkedin.com/in/reangsey07</span>
                    </div>
                    <div className='bg-white rounded-lg shadow-lg p-5 flex items-center gap-3 hover:-translate-y-1 transition ease-in-out'>
                        <img className='w-7 h-5' src={locationIcon} alt="location" />
                        <span>Phnom Penh, Cambodia</span>
                    </div>
                </div>
                <div className="w-full lg:w-2/5 xl:w-3/5">
                    <div className='bg-white shadow-lg rounded-lg p-5 hover:-translate-y-1 transition ease-in-out'>
                        <span className='bg-black/10 rounded-full py-0.5 px-3 pb-1'>GET IN TOUCH</span>
                        <h3 className='text-3xl sm:text-4xl mb-4 sm:mb-7 mt-5 card-title'>
                            Contact
                        </h3>
                        <label className='mb-2.5 block'>Name</label>
                        <input className='bg-stone-100 w-full py-1.5 px-3 rounded-lg border border-stone-300 focus:outline-none focus:border-black/30' placeholder='YourName' type="text" />
                        <label className='mb-2.5 mt-4 block'>Email</label>
                        <input className='bg-stone-100 w-full py-1.5 px-3 rounded-lg border border-stone-300 focus:outline-none focus:border-black/30' placeholder='Your Email Address' type="email" />
                        <label className='mb-2.5 mt-4 block'>Messange</label>
                        <textarea className='bg-stone-100 w-full h-30 md:h-fit py-1.5 px-3 rounded-lg border border-stone-300 focus:outline-none focus:border-black/30 mb-4' placeholder='Tell me about your project or inquiry...'></textarea>
                        <button type='submit' className='bg-linear-to-r from-black/90 to-black/70 hover:from-black/80 hover:to-black/60 active:from-black/70 active:to-black/50 text-white px-4 py-2 rounded-md cursor-pointer w-full'> Send Message</button>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact