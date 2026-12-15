import React from 'react'

const Footer = () => {
   
  return (
    <div>
         <div id='contact' className="px-6 md:px-16 lg:px-24 xl:px-32 mt-40
         bg-gradient-to-r from-white via-green-200/60 to-white">
            <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
                <div>
                    <img className="w-34 md:w-32" src="./logo.svg" alt="logo" />
                    <p className="max-w-[410px] mt-6">
Create, upload, edit, and delete professional resumes with multiple customizable templates. Enhance your content using AI-powered tools, get personalized career recommendations, remove profile picture backgrounds, and download your resumes as high-quality PDFs.</p>
                </div>
               <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5">
    <ul className="mt-2 space-y-3">
        <p className="text-black font-semibold">Explore</p>
        <li><a href="/" className="hover:text-green-500 transition">Home</a></li>
        <li><a href="/login" className="hover:text-green-500 transition">Feature</a></li>
        <li><a href="/login" className="hover:text-green-500 transition">My Resumes</a></li>
        <li><a href="/login" className="hover:text-green-500 transition">Resume Templates</a></li>
    </ul>

    <ul className="mt-2 space-y-3">
        <p className="text-black font-semibold">AI Features</p>
        <li><a href="/login" className="hover:text-green-500 transition">AI Resume Enhancer</a></li>
        <li><a href="/login" className="hover:text-green-500 transition">AI Career Advisor</a></li>
        <li><a href="/login" className="hover:text-green-500 transition">Summary Enhancer</a></li>
        <li><a href="/login" className="hover:text-green-500 transition">Background Remover</a></li>
    </ul>

    <ul className="mt-2 space-y-3">
        <p className="text-black font-semibold">Resume Tools</p>
        <li><a href="/login" className="hover:text-green-500 transition">Upload Resume</a></li>
        <li><a href="/login" className="hover:text-green-500 transition">Edit Resume</a></li>
        <li><a href="/login" className="hover:text-green-500 transition">Download PDF</a></li>
        <li><a href="/login" className="hover:text-green-500 transition">Manage Resumes</a></li>
    </ul>
</div>
            </div>
            <p className="py-4 text-center text-sm md:text-base text-gray-500/80">
                Copyright 2026 © Resmue All Right Reserved.
            </p>
        </div>
      
    </div>
  )
}

export default Footer
