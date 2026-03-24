import * as React from "react"
import Image from "next/image"

interface ProductCardProps {
  title: string;
  price: string;
  imageUrl: string;
  badge?: string;
}

export function ProductCard({ title, price, imageUrl, badge }: ProductCardProps) {
  return (
    <div className="group flex flex-col gap-4 p-4 rounded-3xl bg-surface-container-lowest transition-all duration-500 hover:shadow-ambient cursor-pointer w-full">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface-container-high flex-shrink-0">
        <Image 
          src={imageUrl} 
          alt={title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {badge && (
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-flex items-center rounded-3xl px-3 py-1 font-sans text-label-md font-bold tracking-wider uppercase bg-tertiary text-on-tertiary">
              {badge}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2 px-2 pb-2">
        <h3 className="text-title-md text-on-surface font-sans">{title}</h3>
        <p className="text-body-md text-on-surface/70 font-sans">{price}</p>
      </div>
    </div>
  )
}
