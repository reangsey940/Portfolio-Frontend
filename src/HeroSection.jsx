import React from "react";
import { ArrowRight, GraduationCap, Layers } from "lucide-react";
import profilePic from './assets/picWhiteBg.webp'

const techStack = [
    { icon: "5", iconClass: "text-orange-600 font-bold", label: "HTML" },
    { icon: "3", iconClass: "text-blue-600 font-bold", label: "CSS" },
    {
        icon: "JS",
        iconClass:
            "bg-yellow-300 text-slate-900 px-1 rounded text-[10px] font-bold",
        label: "JavaScript",
    },
    { icon: "⚛", iconClass: "text-cyan-500 font-bold", label: "React" },
    { icon: "≈", iconClass: "text-teal-500 font-bold", label: "Tailwind" },
    { icon: "⬡", iconClass: "text-green-600 font-bold", label: "Node.js" },
];

const navLinks = [
    { href: "#home", label: "Home", active: true },
    { href: "#about", label: "About", active: false },
    { href: "#skill", label: "Skill", active: false },
    { href: "#project", label: "Project", active: false },
    { href: "#contact", label: "Contact", active: false },
];

export default function HeroSection() {
    return (
        <section
            id="home"
            className="hero-bg relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pt-6 pb-8 sm:px-8"
        >
            {/* Soft Ambient Glows */}
            <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl" />
            <div className="pointer-events-none absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-cyan-200/30 blur-3xl" />

            {/* Floating Pill Navbar */}
            <header className="relative z-20 mx-auto w-full max-w-6xl">
                <nav className="flex items-center justify-between rounded-full border border-slate-200/80 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-md sm:px-6">
                    {/* Brand */}
                    <a href="#home" className="flex items-center gap-3">
                        <img
                            src="/your-avatar.jpg"
                            alt="Reangsey"
                            className="h-9 w-9 rounded-full object-cover ring-2 ring-teal-500/20"
                        />
                        <span className="font-semibold tracking-tight text-slate-800">
                            °♫Reangsey.°
                        </span>
                    </a>

                    {/* Navigation Links */}
                    <ul className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
                        {navLinks.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    className={
                                        item.active
                                            ? "relative font-semibold text-teal-600 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-teal-600"
                                            : "transition hover:text-slate-900"
                                    }
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* CTA Button */}
                    <a
                        href="#contact"
                        className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
                    >
                        Hire Me
                    </a>
                </nav>
            </header>

            {/* Hero Content Grid */}
            <main className="relative z-10 mx-auto my-auto w-full max-w-6xl py-12 lg:py-16">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                    {/* Left Column: Intro & CTA */}
                    <div className="space-y-6 lg:col-span-7">
                        {/* Status Badge */}
                        <div className="shadow-xs inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wider text-slate-600">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-teal-500" />
                            AVAILABLE FOR PROJECTS
                        </div>

                        {/* Headline */}
                        <div className="space-y-3">
                            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem]">
                                Hi, I&apos;m Leam <br />
                                <span className="text-teal-700 underline decoration-teal-200 decoration-4 underline-offset-8">
                                    Rithreangsey.
                                </span>
                            </h1>

                            <p className="flex items-center gap-2 pt-1 text-lg font-semibold text-teal-700">
                                Creative Full-Stack Web Developer
                                <span className="inline-flex items-center justify-center rounded bg-teal-700 px-1.5 py-0.5 font-mono text-xs text-white">
                                    &gt;_
                                </span>
                            </p>
                        </div>

                        {/* Bio */}
                        <p className="max-w-xl text-base leading-relaxed text-slate-600">
                            I am currently a third-year Computer Science student and have
                            gained a lot of knowledge in this field.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
                            >
                                Let&apos;s Talk
                                <ArrowRight className="h-4 w-4" />
                            </a>
                            <a
                                href="#project"
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                                View My Work
                            </a>
                        </div>

                        {/* Tech Stack Pills */}
                        <div className="flex flex-wrap items-center gap-2.5 pt-4">
                            {techStack.map((tech) => (
                                <span key={tech.label} className="tech-pill">
                                    <span className={tech.iconClass}>{tech.icon}</span>
                                    {tech.label}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Portrait & Floating Badges */}
                    <div className="flex justify-center lg:col-span-5">
                        <div className="relative flex items-center justify-center">
                            {/* Decorative Dot Matrix Behind Portrait */}
                            <div className="dot-pattern pointer-events-none absolute -inset-12 -z-10 opacity-60" />

                            {/* Decorative Orbit Ring */}
                            <div className="orbit-ring pointer-events-none absolute -inset-6 rounded-full border border-teal-500/20">
                                <span className="absolute top-1/4 -left-1.5 h-3 w-3 rounded-full bg-teal-600 shadow-sm" />
                                <span className="absolute right-8 bottom-6 h-2.5 w-2.5 rounded-full bg-amber-400" />
                            </div>

                            {/* Glassmorphic Frame */}
                            <div className="relative rounded-3xl border border-white/80 bg-gradient-to-br from-teal-100/60 via-white/70 to-slate-200/60 p-4 shadow-xl backdrop-blur-md">
                                <div className="overflow-hidden rounded-2xl bg-white shadow-inner">
                                    <img
                                        src={profilePic}
                                        alt="Leam Rithreangsey"
                                        className="h-[340px] w-[270px] object-cover object-top sm:h-[370px] sm:w-[290px]"
                                    />
                                </div>

                                {/* Top-Left Floating Badge */}
                                <div className="floating-slow absolute -top-5 -left-10 flex items-center gap-2 rounded-full border border-slate-100 bg-white/95 px-4 py-2 text-xs font-semibold text-slate-700 shadow-md backdrop-blur sm:-left-14">
                                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-teal-700 text-[10px] text-white">
                                        ✓
                                    </span>
                                    +5 Completed Projects
                                </div>

                                {/* Middle-Right Floating Badges */}
                                <div className="floating-delayed absolute top-14 -right-6 flex flex-col gap-2.5 sm:-right-12">
                                    <div className="flex items-center gap-2 rounded-full border border-slate-100 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-md">
                                        <GraduationCap className="h-3.5 w-3.5 text-teal-700" />
                                        3rd Year CS Student
                                    </div>
                                    <div className="flex items-center gap-2 rounded-full border border-slate-100 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-md">
                                        <Layers className="h-3.5 w-3.5 text-teal-700" />
                                        Full-Stack Dev
                                    </div>
                                </div>

                                {/* Bottom-Right Tech Mini Card */}
                                <div className="absolute right-4 -bottom-4 flex items-center gap-2 rounded-xl border border-slate-100 bg-white/95 px-3 py-1.5 shadow-md">
                                    <span className="text-sm font-bold text-cyan-500">⚛</span>
                                    <span className="rounded bg-yellow-300 px-1 text-[10px] font-bold text-slate-900">
                                        JS
                                    </span>
                                    <span className="text-xs font-bold text-blue-600">Py</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Scroll Down Indicator */}
            <div className="relative z-10 flex flex-col items-center gap-1.5 text-slate-400">
                <div className="flex h-7 w-4 items-start justify-center rounded-full border border-slate-400 p-1">
                    <span className="h-1.5 w-0.5 animate-bounce rounded-full bg-slate-500" />
                </div>
                <span className="text-xs font-medium tracking-wide">Scroll down</span>
            </div>
        </section>
    );
}