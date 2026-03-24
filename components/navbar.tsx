import * as React from "react"

export function Navbar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 md:p-6 pointer-events-none">
      <nav className="pointer-events-auto flex items-center justify-between w-full max-w-5xl rounded-3xl px-6 py-4 bg-surface/80 backdrop-blur-md shadow-sm transition-all text-on-surface border border-outline-variant/5 hover:border-outline-variant/15">
        <div className="flex items-center gap-8">
          <span className="text-headline-md font-sans tracking-tight text-primary">Atelier.</span>
          <div className="hidden md:flex gap-6">
            <a href="#" className="text-label-md hover:text-primary transition-colors">Koleksi</a>
            <a href="#" className="text-label-md hover:text-primary transition-colors">Kategori</a>
            <a href="#" className="text-label-md hover:text-primary transition-colors">Jurnal</a>
          </div>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <button className="relative w-[44px] h-[44px] flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <span className="sr-only">Search</span>
          </button>
          <button className="relative w-[44px] h-[44px] flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span className="absolute top-[8px] right-[8px] w-2.5 h-2.5 rounded-full bg-tertiary shadow-sm"></span>
            <span className="sr-only">Cart</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
