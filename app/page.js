"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Search,
  ChevronDown,
  TrendingUp,
  Sparkles,
  FileText,
  Users,
  Tag,
  BookOpen,
  Briefcase,
  PlusSquare,
  BookText,
  Trophy,
  HelpCircle,
  Twitter,
  Facebook,
  Instagram,
  Dribbble,
  Youtube,
  Music2
} from "lucide-react";





export default function Home() {
  const [showFooter, setShowFooter] = useState(true);

  const moreItems = [
    { img: "/images/grid1.jpg", title: "Bento Cards v1" },
    { img: "/images/grid2.jpg", title: "Dark Dashboard UI" },
    { img: "/images/grid3.jpg", title: "Modern Landing" },
    { img: "/images/grid4.jpg", title: "App UI Kit" },
  ];

  const categories = [
    { name: "Mobile", img: "/images/scroll1.jpg" },
    { name: "Illustration", img: "/images/scroll2.jpg" },
    { name: "Branding", img: "/images/scroll3.jpg" },
    { name: "Web Design", img: "/images/scroll4.jpg" },
    { name: "Product Design", img: "/images/scroll5.jpg" },
  ];

  const scrollingItems = [...categories, ...categories];

  return (
    <main className="min-h-screen bg-white pb-20">

      {/* HEADER */}
<header className="sticky top-0 bg-white border-b border-gray-200 py-4 px-8 flex items-center justify-between z-50">

  {/* Left Section */}
  <div className="flex items-center gap-6">

    {/* Logo */}
    <Image
      src="/images/logo.png"
      alt="Dribbble"
      width={110}
      height={30}
    />

    {/* Search Bar */}
    <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-[620px] h-[60px]">
      <input
        type="text"
        placeholder="What are you looking for?"
        className="bg-transparent outline-none flex-1 text-sm"
      />

      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span>Shots</span>
        <ChevronDown size={16} />
      </div>

      <button className="ml-4 bg-pink-500 p-2 rounded-full text-white">
        <Search size={16} />
      </button>
    </div>

  </div>

  {/* Middle Nav */}
  <nav className="hidden lg:flex items-center gap-8 text-sm text-gray-700">
    <div className="relative group">

  <div className="flex items-center gap-1 cursor-pointer hover:text-black font-semibold">
    <span>Explore</span>
    <ChevronDown size={28} />
  </div>

  {/* DROPDOWN */}
  <div className="absolute top-full left-0 mt-4 w-64 bg-white rounded-xl shadow-xl border border-gray-200
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible
                  transition-all duration-200">

    <div className="p-4 space-y-4 text-sm text-gray-700">

      <div className="flex items-center gap-2 hover:text-black cursor-pointer">
        <TrendingUp size={16} />
        Popular
      </div>

      <div className="flex items-center gap-2 hover:text-black cursor-pointer">
        <Sparkles size={16} />
        New and Noteworthy
      </div>

      <hr className="border-gray-200" />

      <div className="space-y-3">
        <div className="hover:text-black cursor-pointer">Product Design</div>
        <div className="hover:text-black cursor-pointer">Web Design</div>
        <div className="hover:text-black cursor-pointer">Animation</div>
        <div className="hover:text-black cursor-pointer">Branding</div>
        <div className="hover:text-black cursor-pointer">Illustration</div>
        <div className="hover:text-black cursor-pointer">Mobile</div>
        <div className="hover:text-black cursor-pointer">Typography</div>
        <div className="hover:text-black cursor-pointer">Print</div>
      </div>

    </div>
  </div>
</div>

    <div className="relative group">

  <div className="flex items-center gap-1 cursor-pointer hover:text-black font-semibold">
    <span>Hire Talent</span>
    <ChevronDown size={16} />
  </div>

  {/* DROPDOWN PANEL */}
  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[520px] bg-white rounded-xl shadow-2xl border border-gray-200
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible
                  transition-all duration-200 z-50">

    <div className="p-6 space-y-6 text-sm text-gray-700">

      {/* Row 1 */}
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <FileText size={22} />
          <div>
            <div className="font-semibold hover:text-black cursor-pointer">
              Start Project Brief
            </div>
            <div className="text-gray-500">
              Get recommendations and proposals
            </div>
          </div>
        </div>

        <div className="font-semibold hover:text-black cursor-pointer">
          Post a Full-Time Job →
        </div>
      </div>

      {/* Row 2 */}
      <div className="flex gap-4">
        <Users size={22} />
        <div>
          <div className="font-semibold hover:text-black cursor-pointer">
            Browse Profiles
          </div>
          <div className="text-gray-500">
            Find and message talent directly
          </div>
        </div>
      </div>

      {/* Row 3 */}
      <div className="flex gap-4">
        <Tag size={22} />
        <div>
          <div className="font-semibold hover:text-black cursor-pointer">
            Explore Services
          </div>
          <div className="text-gray-500">
            Hire quickly with pre-packaged services
          </div>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Bottom Link */}
      <div className="flex gap-3 items-center hover:text-black cursor-pointer">
        <BookOpen size={18} />
        <span>
          Learn more about how hiring works on Dribbble →
        </span>
      </div>

    </div>
  </div>
</div>

    <div className="relative group">

  <div className="flex items-center gap-1 cursor-pointer hover:text-black font-semibold">
    <span>Get Hired</span>
    <ChevronDown size={16} />
  </div>

  {/* DROPDOWN PANEL */}
  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[520px] bg-white rounded-xl shadow-2xl border border-gray-200
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible
                  transition-all duration-200 z-50">

    <div className="p-6 space-y-6 text-sm text-gray-700">

      {/* Row 1 */}
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <FileText size={22} />
          <div>
            <div className="font-semibold hover:text-black cursor-pointer">
              Browse Project Briefs
            </div>
            <div className="text-gray-500">
              Send proposals to clients
            </div>
          </div>
        </div>

        <div className="space-y-3 text-right">
          <div className="font-semibold hover:text-black cursor-pointer">
            Upgrade to Pro →
          </div>
          <div className="font-semibold hover:text-black cursor-pointer">
            Advertise with Us →
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="flex gap-4">
        <PlusSquare size={22} />
        <div>
          <div className="font-semibold hover:text-black cursor-pointer">
            Add a Service
          </div>
          <div className="text-gray-500">
            Let clients purchase your services
          </div>
        </div>
      </div>

      {/* Row 3 */}
      <div className="flex gap-4">
        <Briefcase size={22} />
        <div>
          <div className="font-semibold hover:text-black cursor-pointer">
            Apply to Full-Time Jobs
          </div>
          <div className="text-gray-500">
            View open design roles
          </div>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Bottom Link */}
      <div className="flex gap-3 items-center hover:text-black cursor-pointer">
        <BookOpen size={18} />
        <span>
          Learn more about getting hired on Dribbble →
        </span>
      </div>

    </div>
  </div>
</div>

    <div className="relative group">

  <div className="flex items-center gap-1 cursor-pointer hover:text-black font-semibold">
    <span>Community</span>
    <ChevronDown size={16} />
  </div>

  {/* DROPDOWN PANEL */}
  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[520px] bg-white rounded-xl shadow-2xl border border-gray-200
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible
                  transition-all duration-200 z-50">

    <div className="p-6 space-y-6 text-sm text-gray-700">

      {/* Blog */}
      <div className="flex gap-4">
        <BookText size={22} />
        <div>
          <div className="font-semibold hover:text-black cursor-pointer">
            Blog
          </div>
          <div className="text-gray-500">
            Design inspiration, stories, and tips
          </div>
        </div>
      </div>

      {/* Playoffs */}
      <div className="flex gap-4">
        <Trophy size={22} />
        <div>
          <div className="font-semibold hover:text-black cursor-pointer">
            Playoffs
          </div>
          <div className="text-gray-500">
            Join creative challenges and show your skills
          </div>
        </div>
      </div>

      {/* Help Center */}
      <div className="flex gap-4">
        <HelpCircle size={22} />
        <div>
          <div className="font-semibold hover:text-black cursor-pointer">
            Help Center
          </div>
          <div className="text-gray-500">
            Get quick answers and learn how to use Dribbble
          </div>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Follow Section */}
      <div className="flex items-center justify-between">
        <span className="text-gray-600 font-medium">Follow Us</span>

        <div className="flex gap-4 text-gray-600">
          <Instagram size={18} className="hover:text-black cursor-pointer" />
          <Twitter size={18} className="hover:text-black cursor-pointer" />
          <Youtube size={18} className="hover:text-black cursor-pointer" />
          <Music2 size={18} className="hover:text-black cursor-pointer" />
        </div>
      </div>

    </div>
  </div>
</div>

  </nav>

  {/* Right Section */}
  <div className="flex items-center gap-6 text-sm">
    <span className="cursor-pointer hover:text-black">Sign up</span>

    <button className="bg-[#0b0b2e] text-white px-6 py-2 rounded-full hover:scale-105 transition">
      Log in
    </button>
  </div>

</header>

{/* TITLE */}
<section className="bg-white">
  <div className="max-w-6xl mx-auto px-6 pt-12">
    <h1 className="text-3xl font-semibold mb-8">
      SimpleList - Landing Page
    </h1>
  </div>
</section>


{/* STICKY AUTHOR BAR */}
<section className="sticky top-[80px] z-40 bg-white border-b border-gray-200">
  <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

    {/* Left */}
    <div className="flex items-center gap-4">
      <button className="relative w-14 h-14 bg-black rounded-full flex items-center justify-center shadow-md hover:scale-105 transition">
        <Image
          src="/images/icon.webp"
          alt="Logo"
          width={40}
          height={40}
          className="object-contain pointer-events-none"
        />
      </button>

      <div className="flex items-center gap-3 text-sm">
        <span className="font-semibold">Tran Mau Tri Tam</span>
        <span className="text-gray-500">for UI8</span>
        <span className="text-green-600">Available for work</span>
        <button className="text-gray-600 hover:text-black transition">
          Follow
        </button>
      </div>
    </div>

    {/* Right */}
    <div className="flex items-center gap-4">
      <button className="w-10 h-10 border rounded-full flex items-center justify-center hover:bg-gray-100 transition">
        ❤️
      </button>
      <button className="w-10 h-10 border rounded-full flex items-center justify-center hover:bg-gray-100 transition">
        🔖
      </button>
      <button className="bg-[#0b0b2e] text-white px-6 py-2 rounded-full hover:scale-105 transition">
        Work with us
      </button>
    </div>

  </div>
</section>


{/* HERO */}
<section className="max-w-6xl mx-auto px-6 pt-12">
  <div className="relative w-full h-[650px] rounded-2xl overflow-hidden shadow-xl">
    <video
      src="/videos/Hero.mp4"
      autoPlay
      muted
      loop
      playsInline
      className="w-full h-full object-cover"
    />
  </div>
</section>


      {/* AUTHOR INTRO SECTION */}
<section className="max-w-4xl mx-auto py-14 px-6 text-center">

  {/* Intro Text */}
  <div className="mb-16 text-gray-800 text-lg space-y-2 text-left max-w-3xl mx-auto">
  <p>Hello everyone, I hope you enjoy it.</p>
  <p>The coded version will be available soon.</p>
</div>


  {/* Line + Logo + Line */}
  <div className="flex items-center justify-center gap-6 mb-8">
    <div className="flex-1 h-px bg-gray-300" />

    <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center shadow-md">
      <Image
        src="/images/icon.webp"
        alt="UI8"
        width={45}
        height={45}
        className="object-contain"
      />
    </div>

    <div className="flex-1 h-px bg-gray-300" />
  </div>

  {/* UI8 Info */}
  <h2 className="text-2xl font-semibold mb-2">UI8</h2>

  <p className="text-gray-600 mb-6">
    Design studio / Resources for designers.
  </p>

  <button className="bg-[#0b0b2e] text-white px-8 py-3 rounded-full hover:scale-105 transition">
    Work with us
  </button>

</section>


      


      {/* MORE BY UI8 */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex justify-between mb-6">
          <h3 className="font-semibold text-lg">More by UI8</h3>
          <span className="text-sm text-gray-500 cursor-pointer">
            View profile
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {moreItems.map((item, index) => (
            <div
              key={index}
              className="relative h-44 rounded-xl overflow-hidden shadow-sm group cursor-pointer"
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-300" />

              <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition duration-300">
                <h4 className="font-semibold text-sm">{item.title}</h4>
              </div>

              <div className="absolute bottom-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transition duration-300">
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition">
                  ❤️
                </button>
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition">
                  🔖
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      

      {/* AUTO SCROLL SECTION */}
      <section className="mt-44 py-16 bg-white overflow-hidden">

        <div className="flex gap-12 animate-scroll px-6">
          {scrollingItems.map((item, index) => (
            <div key={index} className="flex flex-col items-start group cursor-pointer">

              <div className="relative min-w-[180px] h-36">

                {/* Back layer 1 */}
                <div className="absolute inset-0 bg-purple-200 rounded-2xl 
                                translate-x-4 -translate-y-4 
                                transition-all duration-500 
                                group-hover:translate-x-2 group-hover:-translate-y-2" />

                {/* Back layer 2 */}
                <div className="absolute inset-0 bg-blue-200 rounded-2xl 
                                translate-x-2 -translate-y-2 
                                transition-all duration-500 
                                group-hover:translate-x-1 group-hover:-translate-y-1" />

                {/* Main card */}
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg 
                                transition-all duration-500 
                                group-hover:-translate-y-2 group-hover:shadow-2xl">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              <p className="mt-4 text-gray-700 font-medium text-sm">
                {item.name}
              </p>

            </div>
          ))}
        </div>
      </section>

      {/* PROMO FOOTER */}
      {showFooter && (
        <footer className="fixed bottom-0 left-0 w-full bg-[#0b0b2e] text-white py-4 px-6 flex items-center justify-center z-50 transition-all duration-300">

          <div className="flex items-center gap-6 text-sm">
            <p className="text-center">
              Get 20% (up to $100) off your first payment for design and development
              services. Use code <span className="font-semibold">WELCOME20</span> 🎉
            </p>

            <button className="bg-white text-black px-5 py-2 rounded-full font-medium hover:scale-105 transition">
              Get Started
            </button>
          </div>

          <button
            onClick={() => setShowFooter(false)}
            className="absolute right-6 text-gray-300 hover:text-white transition text-lg"
          >
            ✕
          </button>

        </footer>
      )}

      {/* MAIN FOOTER */}
<footer className="bg-white border-t border-gray-200 pt-16 pb-10">

  <div className="max-w-6xl mx-auto px-6">

    {/* Top Row */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-8">

      {/* Logo */}
      <div>
        <Image
          src="/images/logo.png"
          alt="Dribbble"
          width={140}
          height={40}
        />
      </div>

      {/* Navigation Links */}
      <div className="flex flex-wrap justify-center gap-8 text-gray-700 text-sm">
        <a className="hover:text-black cursor-pointer font-bold">For designers</a>
        <a className="hover:text-black cursor-pointer font-bold">Hire talent</a>
        <a className="hover:text-black cursor-pointer font-bold">Inspiration</a>
        <a className="hover:text-black cursor-pointer font-bold">Advertising</a>
        <a className="hover:text-black cursor-pointer font-bold">Blog</a>
        <a className="hover:text-black cursor-pointer font-bold">About</a>
        <a className="hover:text-black cursor-pointer font-bold">Careers</a>
        <a className="hover:text-black cursor-pointer font-bold">Support</a>
      </div>

      {/* Social Icons */}
<div className="flex gap-4 text-gray-500">

  <a href="#" className="hover:text-black transition">
    <Twitter size={18} strokeWidth={1.5} />

  </a>

  <a href="#" className="hover:text-black transition">
    <Facebook size={20} />
  </a>

  <a href="#" className="hover:text-black transition">
    <Instagram size={20} />
  </a>

  <a href="#" className="hover:text-black transition">
    <Dribbble size={20} />
  </a>
</div>


    </div>

    {/* Bottom Row */}
    <div className="flex flex-col md:flex-row justify-between items-center mt-12 text-sm text-gray-500 gap-6">

      <div className="flex gap-6">
        <span>© 2026 Dribbble</span>
        <span className="cursor-pointer hover:text-black ">Terms</span>
        <span className="cursor-pointer hover:text-black">Privacy</span>
        <span className="cursor-pointer hover:text-black">Cookies</span>
      </div>

      <div className="flex flex-wrap gap-6">
        <span className="cursor-pointer hover:text-black ">Jobs</span>
        <span className="cursor-pointer hover:text-black ">Designers</span>
        <span className="cursor-pointer hover:text-black ">Freelancers</span>
        <span className="cursor-pointer hover:text-black ">Tags</span>
        <span className="cursor-pointer hover:text-black ">Places</span>
        <span className="cursor-pointer hover:text-black ">Resources</span>
      </div>

    </div>

  </div>
</footer>


    </main>
  );
}
