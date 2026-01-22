'use client'

import { ChevronRight } from 'lucide-react'
import Image from 'next/image'

export default function UsersOverview() {
  return (
    <div className="bg-white rounded-2xl border border-[#E4E4E4] h-full">
      <div className="flex items-center justify-between border-b-[0.5px] border-b-[#F9FAFB] bg-[#F9FAFB] p-4 rounded-t-2xl">
        <div className="flex items-center space-x-2.5">
            <Image src='/profile.svg' alt='profile' width={24} height={24}/>
            <h2 className="text-sm font-medium text-[#292929]">Users Overview</h2>
        </div>
        <button className="text-[#4545FE] text-xs font-medium flex items-center gap-0.5">
            View all <ChevronRight color='#4545FE' size={18}/>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6 p-4">
        <div>
          <div className="text-sm font-medium text-[#525252] leading-5">Total</div>
          <div className="text-2xl leading-[38px] font-semibold text-[#141414]">20.7k</div>
        </div>
        <div>
          <div className="text-sm font-medium text-[#525252] leading-5">Riders</div>
          <div className="text-2xl leading-[38px] font-semibold text-[#141414]">8.5k</div>
        </div>
        <div>
          <div className="text-sm font-medium text-[#525252] leading-5">Subscribers</div>
          <div className="text-2xl leading-[38px] font-semibold text-[#141414]">7.5k</div>
        </div>
      </div>
    </div>
  )
}