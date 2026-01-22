'use client'

import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'
import Image from 'next/image'

const data = [
  { month: 'Jan', value1: 36, value2: 27, value3: 10 },
  { month: 'Feb', value1: 5, value2: 27, value3: 10 },
  { month: 'Mar', value1: 13, value2: 6, value3: 3 },
  { month: 'Apr', value1: 13, value2: 25, value3: 10 },
  { month: 'May', value1: 10, value2: 2, value3: 7 },
  { month: 'Jun', value1: 36, value2: 47, value3: 7 },
  { month: 'Jul', value1: 22, value2: 36, value3: 16 },
  { month: 'Aug', value1: 22, value2: 6, value3: 16 },
  { month: 'Sep', value1: 36, value2: 32, value3: 6 },
]

export default function SalesOverview() {
  const [period, setPeriod] = useState('1 Year')

  return (
    <div className="bg-white rounded-2xl border border-[#E4E4E4]">
        <div className="flex flex-col gap-4 rounded-t-2xl border border-b-[#E4E4E4] px-[23px] py-4">
            <div className='flex justify-between'>
                <div>
                    <h2 className="text-xl font-semibold text-[#191919]">Sales Overview</h2>
                    <p className="text-xs text-[#606060] font-normal">Showing overview Jan 2022 - Sep 2022</p>
                </div>
                <button className="px-[37px] py-4 font-medium text-xs text-[#191919] border border-[#D6D6D6] rounded-[72px] transition-colors">
                    View Transactions
                </button>
            </div>
            <div className="flex items-center space-x-3 ml-auto">
                <button className="px-[17.5px] py-[7.5px] font-normal text-sm text-[#3D3D3D] hover:bg-gray-50 rounded-lg">
                    1 Week
                </button>
                <button className="px-[17.5px] py-[7.5px] font-normal text-sm text-[#3D3D3D] hover:bg-gray-50 rounded-lg">
                    1 Month
                </button>
                <button className="px-[17.5px] py-[7.5px] font-semibold text-sm bg-[#F5F5F5] text-[#3D3D3D] rounded-lg">
                    1 Year
                </button>
                
            </div>
        </div>

        <div className='flex items-center py-4 pl-2 pr-[23px] gap-3'>
            <div className="flex-1 h-[185px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                        <CartesianGrid strokeDasharray="0 0" stroke="" vertical={false} horizontal={false}/>
                        <XAxis 
                            dataKey="month" 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9CA3AF', fontSize: 10 }}
                            padding={{ left: 0, right: 0 }}
                        />
                        <YAxis 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9CA3AF', fontSize: 10 }}
                        />
                        <Bar dataKey="value1" fill="#4545FE" width={4} />
                        <Bar dataKey="value2" fill="#12B76A" width={4}/>
                        <Bar dataKey="value3" fill="#F04438" width={4}/>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="border border-[#E4E4E4] rounded-xl p-3">
                    <div className="text-base font-semibold text-[#4545FE]">₦120,000,000.00</div>
                    <div className="flex items-center mt-2 gap-[7px]">
                        <span className="font-medium text-[10px] text-[#3D3D3D]">Total Inflow</span>
                        <div className="flex items-center font-normal text-[10px] text-[#12B76A]">
                            <Image src='/trendup.svg' alt='up' width={14} height={14} className='mr-1'/>
                            2.5%
                        </div>
                    </div>
                </div>

                <div className="border border-[#E4E4E4] rounded-xl p-3">
                    <div className="text-base font-semibold text-[#12B76A]">₦50,000,000.00</div>
                    <div className="flex items-center mt-2 gap-[7px]">
                        <span className="font-medium text-[10px] text-[#3D3D3D]">MRR</span>
                        <div className="flex items-center font-normal text-[10px] text-[#12B76A]">
                            <Image src='/trendup.svg' alt='up' width={14} height={14} className='mr-1'/>
                            2.5%
                        </div>
                    </div>
                </div>

                <div className="border border-[#E4E4E4] rounded-xl p-3">
                    <div className="text-base font-semibold text-[#14B8A6]">₦200,000,000.00</div>
                    <div className="flex items-center mt-2 gap-[7px]">
                        <span className="font-medium text-[10px] text-[#3D3D3D]">Commission Revenue</span>
                        <div className="flex items-center font-normal text-[10px] text-[#14B8A6]">
                            <Image src='/trenddown.svg' alt='up' width={14} height={14} className='mr-1'/>
                            0.5%
                        </div>
                    </div>
                </div>

                <div className="border border-[#E4E4E4] rounded-xl p-3">
                    <div className="text-base font-semibold text-[#F04438]">₦100,000,000.00</div>
                    <div className="flex items-center mt-2 gap-[7px]">
                        <span className="font-medium text-[10px] text-[#3D3D3D]">ORY</span>
                        <div className="flex items-center font-normal text-[10px] text-[#F04438]">
                            <Image src='/trenderror.svg' alt='up' width={14} height={14} className='mr-1'/>
                            0.8%
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}