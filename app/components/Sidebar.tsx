'use client'

import Image from 'next/image'

export default function Sidebar() {
  const menuItems = [
    { icon: '/Home 1.svg', label: 'Dashboard', active: true },
    { icon: '/Toolbox.svg', label: 'Listings', active: false },
    { icon: '/Profile 1.svg', label: 'Users', active: false },
    { icon: '/Article.svg', label: 'Request', active: false },
    { icon: '/Scroll.svg', label: 'Applications', active: false },
    { icon: '/task-square.svg', label: 'Tasks', active: false },
  ]

  return (
    <header className="w-full bg-white border-r border-gray-200 h-[67px] px-[78px] flex items-center">
      <nav className="flex items-center justify-between w-full">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`flex items-center space-x-2.5 px-[21px] py-[7px] text-sm rounded-lg transition-colors ${
              item.active
                ? 'bg-[#176D5826] text-[#176D58] font-semibold'
                : 'text-[#3D3D3D] hover:bg-[#176D5826] font-normal'
            }`}
          >
            <Image src={item.icon} alt={item.label} width={24} height={24} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>
    </header>
  )
}