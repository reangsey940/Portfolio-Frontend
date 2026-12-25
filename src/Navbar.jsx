


// import React, { useEffect, useState } from 'react'
// import profile from './assets/profile.jpg'
// import { Menu, X, Award, Podium, User, PhoneLog, HouseArrowLeft } from 'lucide-react'
// import {
//   Sheet,
//   SheetContent,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
//   SheetClose,
// } from "@/components/ui/sheet";

// // const sections = ['home', 'about', 'skill', 'project', 'contact']
// // const sections = [
// //   { id: 'home', Icon: HouseArrowLeft },
// //   { id: 'about', Icon: User },
// //   { id: 'skill', Icon: Award },
// //   { id: 'project', Icon: Podium },
// //   { id: 'contact', Icon: PhoneLog },
// // ]
// // import { Home, User, Award, Podium, Phone } from 'lucide-react'

// const sections = [
//   { id: 'home', Icon: HouseArrowLeft },
//   { id: 'about', Icon: User },
//   { id: 'skill', Icon: Award },
//   { id: 'project', Icon: Podium },
//   { id: 'contact', Icon: PhoneLog },
// ]

// function Navbar() {
//   const [active, setActive] = useState('home')

//   useEffect(() => {
//     const onScroll = () => {
//       const scrollPos = window.scrollY + 140

//       for (const id of sections) {
//         const el = document.getElementById(id)
//         if (!el) continue
//         if (scrollPos >= el.offsetTop) {
//           setActive(id)
//         }
//       }
//     }

//     window.addEventListener('scroll', onScroll, { passive: true })
//     onScroll()
//     return () => window.removeEventListener('scroll', onScroll)
//   }, [])


//   const [open, setOpen] = useState(false)

//   useEffect(() => {
//     const mq = window.matchMedia('(min-width: 768px)')
//     const handleChange = () => {
//       if (mq.matches) setOpen(false)
//     }

//     handleChange()
//     mq.addEventListener('change', handleChange)
//     return () => mq.removeEventListener('change', handleChange)
//   }, [])

//   return (
//     <header>
//       <nav className='fixed sm:max-w-6xl w-[calc(100%-1rem)] sm:w-[calc(100%-4rem)] top-4 left-1/2 -translate-x-1/2 z-50 backdrop-blur-lg bg-white/30 py-2 px-10 rounded-full flex items-center justify-between m-auto border border-black/20'>
//         <div className='flex gap-4 items-center'>
//           <a href="#home">
//             <img className='rounded-full w-10 h-10 object-cover' src={profile} alt="MyProfile" />
//           </a>
//           <a href="#home">
//             <h3 className='text-lg font-semibold bg-linear-to-r from-[#4B7F8C] via-[#3A6572] to-[#2B4E59] bg-clip-text text-transparent'>˚♫Reangsey.˚</h3>
//           </a>
//         </div>
//         <ul className='hidden md:flex md:gap-3 xl:gap-4'>
//           {sections.map((id) => (
//             <li key={id}>
//               <a
//                 href={`#${id}`}
//                 className={`pt-4 pb-5 px-1 nav-link ${active === id ? 'active bg-linear-to-r from-[#4B7F8C] via-[#3A6572] to-[#2B4E59] bg-clip-text text-transparent' : ''}`}
//               >
//                 {id.charAt(0).toUpperCase() + id.slice(1)}
//               </a>
//             </li>
//           ))}
//         </ul>
//         <div className='flex gap-3 md:hidden'>
//           <Sheet open={open} onOpenChange={setOpen}>
//             <SheetTrigger
//               render={
//                 <button
//                   type="button"
//                   aria-label="Open menu"
//                   className='border border-black/20 rounded-sm p-2.5 cursor-pointer'
//                 >
//                   <Menu size={20} />
//                 </button>
//               }
//             />
//             <SheetContent side="right" showCloseButton={false} className="w-45! sm:w-70! bg-white/20 backdrop-blur-lg">
//               <SheetHeader>
//                 <SheetTitle className="text-left flex items-center justify-between pt-2">
//                   <a href="#home">
//                     <h3 className='card-title text-lg'>˚♫Reangsey.˚</h3>
//                   </a>
//                   <SheetClose><X className='text-gray-700' size={23}></X></SheetClose>
//                 </SheetTitle>
//               </SheetHeader>
//               <ul className='hidden md:flex md:gap-3 xl:gap-4'>
//                 {sections.map(({ id, Icon }) => (
//                   <li key={id}>
//                     <a href={`#${id}`} className="flex items-center gap-2 ...">
//                       <Icon size={18} />
//                       <span>{id.charAt(0).toUpperCase() + id.slice(1)}</span>
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//               <a href="#contact" className='btn-style-border block md:hidden w-fit ml-5'>Hire Me</a>
//             </SheetContent>
//           </Sheet>
//         </div>
//         <a href="#contact" className='btn-style-border hidden md:block'>Hire Me</a>
//       </nav >
//     </header>
//   )
// }

// export default Navbar
























import React, { useEffect, useState } from 'react'
import profile from './assets/profile.jpg'
import seyprofile from './assets/seyProfile.jpg'
import { Menu, X, Award, User, HouseArrowLeft, FolderKanban, PhoneLog } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const sections = ['home', 'about', 'skill', 'project', 'contact']

const icons = {
  home: HouseArrowLeft,
  about: User,
  skill: Award,
  project: FolderKanban,
  contact: PhoneLog,
}

function Navbar() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 140

      for (const id of sections) {
        const el = document.getElementById(id)
        if (!el) continue
        if (scrollPos >= el.offsetTop) {
          setActive(id)
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])


  const [open, setOpen] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handleChange = () => {
      if (mq.matches) setOpen(false)
    }

    handleChange()
    mq.addEventListener('change', handleChange)
    return () => mq.removeEventListener('change', handleChange)
  }, [])

  return (
    <header>
      <nav className='fixed sm:max-w-6xl w-[calc(100%-1rem)] sm:w-[calc(100%-4rem)] top-4 left-1/2 -translate-x-1/2 z-50 backdrop-blur-lg bg-white/30 py-2 px-10 rounded-full flex items-center justify-between m-auto border border-black/20'>
        <div className='flex gap-4 items-center'>
          <a href="#home">
            <img className='hidden sm:block rounded-full w-10 h-10 object-cover' src={profile} alt="MyProfile" />
            <img className='block sm:hidden rounded-full w-10 h-10 object-cover' src={seyprofile} alt="MyProfile" />
          </a>
          <a href="#home">
            <h3 className='text-lg font-semibold bg-linear-to-r from-[#4B7F8C] via-[#3A6572] to-[#2B4E59] bg-clip-text text-transparent'>˚♫Reangsey.˚</h3>
          </a>
        </div>
        <ul className='hidden md:flex md:gap-3 xl:gap-4'>
          {sections.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`pt-4 pb-5 px-1 nav-link ${active === id ? 'active bg-linear-to-r from-[#4B7F8C] via-[#3A6572] to-[#2B4E59] bg-clip-text text-transparent' : ''}`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <div className='flex gap-3 md:hidden'>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label="Open menu"
                  className='border border-black/20 rounded-sm p-2.5 cursor-pointer'
                >
                  <Menu size={20} />
                </button>
              }
            />
            <SheetContent side="right" showCloseButton={false} className="w-45! sm:w-70! bg-white/20 backdrop-blur-lg">
              <SheetHeader>
                <SheetTitle className="text-left flex items-center justify-between pt-2">
                  <a href="#home" onClick={() => setOpen(false)}>
                    <h3 className='card-title text-lg'>˚♫Reangsey.˚</h3>
                  </a>
                  <SheetClose><X className='text-gray-700' size={23}></X></SheetClose>
                </SheetTitle>
              </SheetHeader>
              <ul className='flex flex-col gap-3 px-3 mb-5'>
                {sections.map((id) => {
                  const Icon = icons[id]
                  return (
                    <li key={id} className='bg-white/40 px-3 rounded-md'>
                      <a
                        href={`#${id}`}
                        onClick={() => setOpen(false)}
                        className={`group flex items-center gap-3 rounded-md py-2 nav-link ${active === id ? 'active bg-linear-to-r from-[#4B7F8C] via-[#3A6572] to-[#2B4E59] bg-clip-text text-transparent font-medium' : 'text-gray-700'}`}
                      >
                        <Icon
                          size={18}
                          className={`transition-colors ${active === id ? 'text-[#3A6572]' : 'text-gray-700 group-hover:text-[#3A6572]'}`}
                        />
                        <span
                          className={active === id
                            ? 'bg-linear-to-r from-[#4B7F8C] via-[#3A6572] to-[#2B4E59] bg-clip-text text-transparent'
                            : ''}
                        >
                          {id.charAt(0).toUpperCase() + id.slice(1)}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
              <div className='px-3'>
                <a href="#contact" onClick={() => setOpen(false)} className='btn-style-border block md:hidden w-full text-center'>Hire Me</a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <a href="#contact" className='btn-style-border hidden md:block'>Hire Me</a>
      </nav >
    </header >
  )
}

export default Navbar