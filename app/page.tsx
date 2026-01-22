'use client'

import { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import SalesOverview from './components/SalesOverview'
import ListingsOverview from './components/ListingsOverview'
import UsersOverview from './components/UsersOverview'
import PropertyCard from './components/PropertyCard'
import CalendarPanel from './components/CalendarPanel'
import BudgetModal from './components/BudgetModal'

export default function Dashboard() {
  const [showCalendar, setShowCalendar] = useState(false)
  const [showBudget, setShowBudget] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onCalendarClick={() => setShowCalendar(!showCalendar)}
        onBudgetClick={() => setShowBudget(true)}
      />
      
      <div>
        <Sidebar />
        
        <main className={`flex-1 py-6 px-[78px]`}>
            <div className="mb-6">
                <h1 className="text-[20px] font-semibold text-[#191919]">Welcome, Ahmed</h1>
            </div>
            <div className='flex items-center gap-5'>  
                <div className='w-[66.75%]'>
                    <SalesOverview />
                </div>

                <div className="flex flex-col gap-5 w-[31.7%] self-stretch">
                    <ListingsOverview />
                    <UsersOverview />
                </div>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-6">
                <PropertyCard
                    badge="MOST CLICKED"
                    title="Urban Prime Plaza Premiere"
                    image="/Metric item.jpg"
                />
                <PropertyCard
                    badge="MOST WATCHLISTED"
                    title="Urban Prime Plaza Premiere"
                    image="/Metric item (1).svg"
                />
                <PropertyCard
                    badge="HOTTEST LISTING"
                    title="Urban Prime Plaza Premiere"
                    image="/Metric item (2).svg"
                />
            </div>
        </main>

        {showCalendar && (
          <CalendarPanel onClose={() => setShowCalendar(false)} />
        )}
      </div>

      {showBudget && (
        <BudgetModal onClose={() => setShowBudget(false)} />
      )}
    </div>
  )
}