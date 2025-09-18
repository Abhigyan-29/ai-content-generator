
import { Search } from 'lucide-react'
import React from 'react'


function SearchSection({onSearchInput}:any) {
  return (
    <div className="p-10 bg-gray-800 flex flex-col justify-center items-center text-white">
    

      
      <h2 className="text-3xl font-bold">TEMPLATES</h2>
      <p className="text-sm mt-2 font-semibold">What magic shall we craft today?</p>

      <div className="w-full flex justify-center items-center mt-6">
        <div className="flex gap-2 items-center p-2 border rounded-md bg-white w-full sm:w-[60%] md:w-[40%] lg:w-[30%]">
          <Search className="text-primary" />
          <input
            type="text"
            placeholder="Search"
            onChange={(event)=>onSearchInput(event.target.value)}
            className="bg-transparent w-full outline-none text-black"
          />
        </div>
      </div>
    </div>
  )
}

export default SearchSection
