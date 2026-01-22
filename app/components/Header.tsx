'use client'

import { FileText, Calendar, RotateCw, Wallet, Grid3x3, User } from 'lucide-react'
import Image from 'next/image'

interface HeaderProps {
  onCalendarClick: () => void
  onBudgetClick: () => void
}

export default function Header({ onCalendarClick, onBudgetClick }: HeaderProps) {
  return (
    <header className="bg-[#105B48] text-white h-[82px]">
        <div className="flex items-center justify-between px-[78px] py-4 h-full">
            <div className="flex items-center">
                <Image src='/Logo.svg' alt='logo' width={200} height={26.02}/>
            </div>

            <div className="flex items-center space-x-6">
                <button onClick={onBudgetClick} className="hover:bg-[#1E7A67] rounded-lg transition-colors">
                    <Image src='/calculator.svg' alt='calculator' width={32} height={32}/>
                </button>
                <button 
                    onClick={onCalendarClick}
                    className="hover:bg-[#1E7A67] rounded-lg transition-colors"
                >
                    <Image src='/Calendar.svg' alt='calendar' width={34} height={34}/>
                </button>
                <button className="hover:bg-[#1E7A67] rounded-lg transition-colors">
                    <Image src='/search.svg' alt='search' width={32} height={32}/>
                </button>
                <button 
                    className="hover:bg-[#1E7A67] rounded-lg transition-colors"
                >
                    <Image src='/Payout Center.svg' alt='payout' width={32} height={32}/>
                </button>
                <button className="hover:bg-[#1E7A67] rounded-lg transition-colors">
                    <Image src='/Marketplace.svg' alt='search' width={27} height={27}/>
                </button>
                <button className="w-10 h-10 bg-white text-[#0F5C4C] rounded-full flex items-center justify-center font-medium text-[23px]">
                    D
                </button>
            </div>
        </div>
    </header>
  )
}