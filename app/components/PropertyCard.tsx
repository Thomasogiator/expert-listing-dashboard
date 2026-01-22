'use client'

interface PropertyCardProps {
  badge: string
  title: string
  image: string
}

export default function PropertyCard({ badge, title, image }: PropertyCardProps) {
  return (
    <div className="relative rounded-xl overflow-hidden h-64 group cursor-pointer">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
        style={{ 
          backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%), url("${image}")`
        }}
      />

      <div className="absolute bottom-4 left-4 right-4">
        <span className="text-sm font-medium text-white">
            {badge}
        </span>
        <h3 className="text-white text-lg font-semibold">{title}</h3>
        <div className="flex mt-2 space-x-1 w-fit m-auto">
          <div className="w-2 h-2 bg-white rounded-full"></div>
          <div className="w-2 h-2 bg-white/50 rounded-full"></div>
          <div className="w-2 h-2 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </div>
  )
}