import React from 'react'
import { useNavigate } from 'react-router-dom'

const Newsletter = () => {
    const navigate = useNavigate()
  return (
   <div className="border border-slate-200 w-full max-w-5xl mx-auto px-10">
            <div className="flex flex-col md:flex-row text-center md:text-left items-center justify-between gap-8 px-3 md:px-10 py-15 -mt-10 -mb-10 w-full">
                <p className="text-xl font-medium max-w-sm">Build a Professional Resume That Helps You Stand Out and Get Hired.</p>
                <button  onClick={() => navigate('/app')} className="flex items-center gap-2 rounded-md py-3 px-5 bg-green-600 hover:bg-green-700 transition text-white">
                    <span>Get Started</span>
                </button>
            </div>
        </div>
  )
}

export default Newsletter
