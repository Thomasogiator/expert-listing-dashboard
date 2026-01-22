'use client'

import { useState } from 'react'
import { X, Plus, Minus } from 'lucide-react'
import Image from 'next/image'

interface BudgetModalProps {
  onClose: () => void
}

export default function BudgetModal({ onClose }: BudgetModalProps) {

  return (
    <div onClick={onClose} className="fixed inset-0 bg-black/50 items-center justify-center z-50 p-4">
        <div className="rounded-[10px] w-[438px] m-auto bg-white">
            <div className='bg-[#0C2841] p-5 pb-0 rounded-t-[10px]'>
                <Image src='/Sketch.svg' alt='calculator' width={385.05} height={258.61} className='w-full' />
            </div>
            <div className='mt-4 pb-4 flex flex-col gap-4 w-[78.54%] m-auto'>
                <div className='flex flex-col gap-[23px]'>
                    <div className='flex items-center gap-3'>
                        <Image src='/setting-4.svg' alt='setting' width={24} height={24}/>
                        <div className='flex flex-col gap-1'>
                            <h6 className='font-semibold text-base text-[#191919]'>Set up annual budgets by account category</h6>
                            <p className='font-normal text-xs text-[#606060]'>Allocate funds across income and expense lines with full visibility.</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <Image src='/trend-up.svg' alt='trend' width={24} height={24}/>
                        <div className='flex flex-col gap-1'>
                            <h6 className='font-semibold text-base text-[#191919]'>Track actuals vs budget in real time</h6>
                            <p className='font-normal text-xs text-[#606060]'>See how your community is performing against plan, month by month.</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <Image src='/align-bottom.svg' alt='bottom' width={24} height={24}/>
                        <div className='flex flex-col gap-1'>
                            <h6 className='font-semibold text-base text-[#191919]'>Adjust figures and forecast with ease</h6>
                            <p className='font-normal text-xs text-[#606060]'>Allocate funds across income and expense lines with full visibility.</p>
                        </div>
                    </div>
                </div>
                <button className='rounded-full bg-[#18181B] px-5 py-3 w-full font-medium text-base text-white'>Create Budget</button>
            </div>
        </div>
        
    </div>
  )
}