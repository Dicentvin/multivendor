import React, { useState } from 'react'

const mydescription = () => {
  const [selectedTab, setSelectedTab]=useState('description')
  return (
    <div>
      <div className="border brder-b bg-slate-400">
        {["description", "review"].map((tab,index)=>(
          <button onClick={()=>selectedTab(tab)} className={`${tab===selectedTab? "border border-b-[1.5px":"text-slate-400"}`}>{tab}</button>
        ))}
      </div>

      <div>
        {selectedTab==="description" &&(
          <p>{product.description}</p>
        )}
      </div>

    </div>
  )
}

export default mydescription