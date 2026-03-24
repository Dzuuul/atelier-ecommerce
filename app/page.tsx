import * as React from "react";
import { 
  Search, ShoppingCart, User, ArrowRight, Laptop, Shirt, Utensils,
  Armchair, Scissors, Dumbbell, ExternalLink, Heart, Star, Truck,
  ShieldCheck, Headset, Banknote, Globe, Camera, AtSign, Send,
  CreditCard, Wallet
} from "lucide-react";

export default function Home() {
  return (
    <div className="bg-surface text-on-surface antialiased">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm dark:shadow-none font-sans antialiased">
        <nav className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-8">
            <a className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50" href="#">Atelier</a>
            <div className="hidden md:flex items-center gap-6">
              <a className="text-primary font-semibold border-b-2 border-primary pb-1" href="#">Beranda</a>
              <a className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors" href="#">Produk</a>
              <a className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors" href="#">Kategori</a>
              <a className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors" href="#">Tentang Kami</a>
            </div>
          </div>
          <div className="flex-1 max-w-md mx-8 hidden lg:block">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
              <input className="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="Cari produk impian Anda..." type="text"/>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-all duration-300 active:scale-95 text-zinc-600 dark:text-zinc-400">
              <ShoppingCart className="w-6 h-6" />
            </button>
            <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-all duration-300 active:scale-95 text-zinc-600 dark:text-zinc-400">
              <User className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </header>

      <main className="pt-24 space-y-20 pb-20">
        {/* Hero Section: Editorial Banner */}
        <section className="max-w-7xl mx-auto px-8">
          <div className="relative h-[600px] rounded-xl overflow-hidden group">
            <img className="absolute inset-0 w-full h-full object-cover" alt="Modern minimalist fashion editorial" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNh1_o_QliXLYFXeBEDyT9CbJ4j7llTSzCh7113YIZmzvtDKSkWk1ib0nQJB51QH5IwSDUZ0lRFAf5mF-cqlA_5_tr_pxUn4VREJ_v9nWQ8HYkeT8RnMvxEeUF5oX3TivepohVgXRHgHX8Da-B1Ct3x1iCv4yq3GSjJtDJFHkrgiDEa7QuCXzvVMWXdhH61wdgCod9KOeB1VKdhCHfajo7-YQDGCTy77xRDSzOK0u17iWrsGrIFa5n0rZv6td0u8gyZ0RnYhy5UX1Q"/>
            <div className="absolute inset-0 bg-gradient-to-r from-on-surface/60 to-transparent flex items-center px-16">
              <div className="max-w-xl text-white">
                <span className="inline-block px-4 py-1 bg-tertiary rounded-full text-[10px] font-bold tracking-widest uppercase mb-6">Koleksi Terbatas</span>
                <h1 className="text-6xl font-bold leading-tight mb-6 tracking-tight">Koleksi Musim Gugur: Diskon hingga 50%</h1>
                <p className="text-lg text-white/90 mb-10 leading-relaxed font-light">Temukan kurasi produk pilihan dari perajin lokal dengan kualitas premium yang mendunia.</p>
                <a className="inline-flex items-center gap-3 bg-primary hover:bg-primary-container text-on-primary px-8 py-4 rounded-xl font-semibold transition-all transform active:scale-95" href="#">
                  Belanja Sekarang
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Category Bento Section */}
        <section className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Jelajahi Kategori</h2>
              <p className="text-outline">Temukan apa yang Anda butuhkan melalui pilihan kategori kami.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            <a className="group flex flex-col items-center p-6 bg-surface-container-low rounded-xl transition-all hover:bg-surface-container-highest" href="#">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <Laptop className="w-8 h-8 text-primary" />
              </div>
              <span className="text-sm font-semibold text-on-surface">Elektronik</span>
            </a>
            <a className="group flex flex-col items-center p-6 bg-surface-container-low rounded-xl transition-all hover:bg-surface-container-highest" href="#">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <Shirt className="w-8 h-8 text-primary" />
              </div>
              <span className="text-sm font-semibold text-on-surface">Pakaian</span>
            </a>
            <a className="group flex flex-col items-center p-6 bg-surface-container-low rounded-xl transition-all hover:bg-surface-container-highest" href="#">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <Utensils className="w-8 h-8 text-primary" />
              </div>
              <span className="text-sm font-semibold text-on-surface">Makanan</span>
            </a>
            <a className="group flex flex-col items-center p-6 bg-surface-container-low rounded-xl transition-all hover:bg-surface-container-highest" href="#">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <Armchair className="w-8 h-8 text-primary" />
              </div>
              <span className="text-sm font-semibold text-on-surface">Furnitur</span>
            </a>
            <a className="group flex flex-col items-center p-6 bg-surface-container-low rounded-xl transition-all hover:bg-surface-container-highest" href="#">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <Scissors className="w-8 h-8 text-primary" />
              </div>
              <span className="text-sm font-semibold text-on-surface">Kecantikan</span>
            </a>
            <a className="group flex flex-col items-center p-6 bg-surface-container-low rounded-xl transition-all hover:bg-surface-container-highest" href="#">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <Dumbbell className="w-8 h-8 text-primary" />
              </div>
              <span className="text-sm font-semibold text-on-surface">Olahraga</span>
            </a>
          </div>
        </section>

        {/* Popular Products */}
        <section className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight">Produk Populer</h2>
            <a className="text-primary font-semibold flex items-center gap-2 hover:underline" href="#">
              Lihat Semua
              <ExternalLink className="w-4 h-4 ml-1" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-surface-container-lowest rounded-xl p-4 transition-all duration-300 shadow-ambient">
              <div className="relative rounded-lg overflow-hidden mb-6 aspect-square bg-surface-container-low">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN4aCAwIBStmjLdWkhq4j3XaPsEw0vto4zQduzZ-f9WohXrTHyrs7dVVVjRJLESzg3dvQUmtFcAVpOGGYP9wY6lhCFY8TP7Gep_fCMZUiOnX_PtL4por0463iPRa8bxUpY7zL3ASlPyEOjuY-GT-4sH8IA1VspxNqgbk1cpCJtW1PMFBsV7-X1UIyihLYJep-U4JnbG8nYKRtfoLbOtdjTXszoUEf6_W5Bq6RN-DQDyqvcNQdHwD_JIHA9QbCHac-6UG9BMNfE9hBe"/>
                <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-on-surface hover:text-tertiary transition-colors">
                  <Heart className="w-5 h-5 text-on-surface group-hover:text-tertiary" />
                </button>
              </div>
              <div className="space-y-1 mb-4">
                <div className="flex items-center gap-1 text-tertiary mb-1">
                  <Star className="w-3 h-3 text-tertiary" fill="currentColor" />
                  <span className="text-xs font-bold text-on-surface">4.9</span>
                  <span className="text-[10px] text-outline ml-1">(120 Ulasan)</span>
                </div>
                <h3 className="text-lg font-medium tracking-tight">Sonic Pro Wireless</h3>
                <p className="text-primary font-bold text-xl">Rp 2.499.000</p>
              </div>
              <button className="w-full py-3 bg-primary text-on-primary rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-primary-container transition-all active:scale-95">
                TAMBAH KE KERANJANG
              </button>
            </div>

            <div className="group bg-surface-container-lowest rounded-xl p-4 transition-all duration-300 shadow-ambient">
              <div className="relative rounded-lg overflow-hidden mb-6 aspect-square bg-surface-container-low">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Product 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA25ESxfWMvsRaaspGHgB14p8Mrn4d_HuQoDfOih5YwC-HUgcxGgeKQD06exzC9OuzCaeKjkC6TDw7CdYi304NEwwvUfdQnMIkFXLZYdrfo3OJ_kyqSH3DfS7vjgCTxScdcSVmkyKi9YmnI5zj4KV9cPndO1JixWbQRpLk11GI-x6WP44bwrrSIaRrCIYhSEjxpTpaChX-l-5HfpDADbHujViUgLb-uQAnQsHTGaoV57hTL8PCgzuW4T0-AxwpJQeUBQVZCcIoTE1hf"/>
                <span className="absolute top-4 left-4 bg-tertiary text-white text-[10px] font-bold px-2 py-1 rounded">PROMO</span>
              </div>
              <div className="space-y-1 mb-4">
                <div className="flex items-center gap-1 text-tertiary mb-1">
                  <Star className="w-3 h-3 text-tertiary" fill="currentColor" />
                  <span className="text-xs font-bold text-on-surface">4.8</span>
                  <span className="text-[10px] text-outline ml-1">(85 Ulasan)</span>
                </div>
                <h3 className="text-lg font-medium tracking-tight">Classic Chronograph</h3>
                <p className="text-primary font-bold text-xl">Rp 1.850.000</p>
              </div>
              <button className="w-full py-3 bg-primary text-on-primary rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-primary-container transition-all active:scale-95">
                TAMBAH KE KERANJANG
              </button>
            </div>

            <div className="group bg-surface-container-lowest rounded-xl p-4 transition-all duration-300 shadow-ambient">
              <div className="relative rounded-lg overflow-hidden mb-6 aspect-square bg-surface-container-low">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Product 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxcQfiZxaR7JUpCa9pMtW35K1_HDAUbgt9pgc57cBRYR7F6HhlDBXnYmd1EL-wo8RklAwPQd5ZXlPMLSy3ZrW-NZYE1D4SJ8GSxmGvrgqsXbabBETa_s-IWlEn5TpcFdjVLbJiRMVaLMV4wHySYy7Gu7YON58WuvDFLhc53qFzcw-M8EVWZt9U3t6KM1J5i8VY-rkqHDSXxtXnQxA-T0az5S1djNdL2OGZr7lXroCREBVxc1hsC6t4aQ8_uo2YRqJZSaKEK7yshqn3"/>
              </div>
              <div className="space-y-1 mb-4">
                <div className="flex items-center gap-1 text-tertiary mb-1">
                  <Star className="w-3 h-3 text-tertiary" fill="currentColor" />
                  <span className="text-xs font-bold text-on-surface">4.7</span>
                  <span className="text-[10px] text-outline ml-1">(240 Ulasan)</span>
                </div>
                <h3 className="text-lg font-medium tracking-tight">Aviator Elite Gold</h3>
                <p className="text-primary font-bold text-xl">Rp 750.000</p>
              </div>
              <button className="w-full py-3 bg-primary text-on-primary rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-primary-container transition-all active:scale-95">
                TAMBAH KE KERANJANG
              </button>
            </div>

            <div className="group bg-surface-container-lowest rounded-xl p-4 transition-all duration-300 shadow-ambient">
              <div className="relative rounded-lg overflow-hidden mb-6 aspect-square bg-surface-container-low">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Product 4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAE4Ck-kGj0i7LuLJBb5Yx9OELe_qa0VXsVeQ95R61I67KnVPy1839QKXzmX-kVCowezTI6henMnTTSwdC05kkyWS72GLQq5G8ianUlWkVaM-OiZNZzdmKS1MOGxGIJDUO71bNTSDVBZFw3oJf_W6wHOimIR6HL8eGb1kaxRI2fj8elfzEi0IUxMaSrF9X5Mbp__BSiCzFzTg6SnNdSATpUyr3WHMy8iMdYbHczr0MiLMls_ynUT93ZDo_JfqtXVhlUiX-fvDdvTKE"/>
              </div>
              <div className="space-y-1 mb-4">
                <div className="flex items-center gap-1 text-tertiary mb-1">
                  <Star className="w-3 h-3 text-tertiary" fill="currentColor" />
                  <span className="text-xs font-bold text-on-surface">4.9</span>
                  <span className="text-[10px] text-outline ml-1">(1.2k Ulasan)</span>
                </div>
                <h3 className="text-lg font-medium tracking-tight">Volt Runner X1</h3>
                <p className="text-primary font-bold text-xl">Rp 1.200.000</p>
              </div>
              <button className="w-full py-3 bg-primary text-on-primary rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-primary-container transition-all active:scale-95">
                TAMBAH KE KERANJANG
              </button>
            </div>
          </div>
        </section>

        {/* Promo Banner: Horizontal */}
        <section className="max-w-7xl mx-auto px-8">
          <div className="bg-primary-container rounded-xl overflow-hidden flex flex-col md:flex-row items-center shadow-sm">
            <div className="flex-1 p-12 text-on-primary relative z-10">
              <h2 className="text-4xl font-bold mb-4 tracking-tight">Kebutuhan Rumah Tangga Lebih Hemat</h2>
              <p className="text-lg mb-8 opacity-90">Dapatkan cashback hingga Rp 100.000 untuk pembelian pertama Anda di kategori Perlengkapan Rumah.</p>
              <div className="flex gap-4">
                <div className="bg-black/10 backdrop-blur-md p-4 rounded-lg">
                  <p className="text-xs uppercase font-bold tracking-widest opacity-80 mb-1 leading-none text-on-primary">Kode Promo</p>
                  <p className="text-2xl font-mono font-bold text-on-primary">RUMAHBARU</p>
                </div>
                <button className="bg-surface text-primary px-8 py-4 rounded-xl font-bold self-center hover:opacity-90 transition-opacity">
                  Klaim Sekarang
                </button>
              </div>
            </div>
            <div className="flex-1 h-full min-h-[300px] w-full relative">
              <img className="absolute inset-0 w-full h-full object-cover" alt="Promo image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBufvqLdX0UpxhkhY-1uQTOcP6NMPWIMLOyfLIPsKt2oWAFPHQU0LL5_C1iQPTZ5k5s6AAA3n6BR7faB7O0-1biymPjzyJbIapn0HTQPc9WwVS3GcoC5gMfdNNIbwdjMPZg2SQu7sql7-dIlvkcDgWR5jr-WhubzdBA1_TDd8RPSWPjkKBqBFHmtkwcvlRxB5l4Lrit4n7CQDHvj13SfqzUq3vlLT-pVGSa0W7ZqzbSgRxTA3VfyVWVGZ4YL1XBrgSOjfIxS6RteNSE"/>
            </div>
          </div>
        </section>

        {/* Features Bar */}
        <section className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12 border-y border-outline-variant/30">
            <div className="flex items-center gap-4">
              <Truck className="w-10 h-10 text-primary" />
              <div>
                <h4 className="font-bold text-sm text-on-surface">Gratis Ongkir</h4>
                <p className="text-xs text-outline">Tanpa minimum pembelian</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ShieldCheck className="w-10 h-10 text-primary" />
              <div>
                <h4 className="font-bold text-sm text-on-surface">Garansi 100%</h4>
                <p className="text-xs text-outline">Produk original berkualitas</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Headset className="w-10 h-10 text-primary" />
              <div>
                <h4 className="font-bold text-sm text-on-surface">Dukungan 24/7</h4>
                <p className="text-xs text-outline">Siap melayani Anda kapanpun</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Banknote className="w-10 h-10 text-primary" />
              <div>
                <h4 className="font-bold text-sm text-on-surface">Pembayaran Aman</h4>
                <p className="text-xs text-outline">Beragam pilihan metode</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low w-full border-t border-outline-variant/20 font-sans tracking-wide">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-7xl mx-auto w-full">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-on-surface">Atelier</h3>
            <p className="text-outline text-sm leading-relaxed">
              Menghadirkan kurasi produk terbaik untuk gaya hidup modern Anda. Kualitas dan estetika dalam satu genggaman.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-all" href="#">
                <Globe className="w-5 h-5" />
              </a>
              <a className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-all" href="#">
                <Camera className="w-5 h-5" />
              </a>
              <a className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-all" href="#">
                <AtSign className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-on-surface">Navigasi</h4>
            <ul className="space-y-4">
              <li><a className="text-outline hover:text-primary transition-all text-sm" href="#">Tentang Kami</a></li>
              <li><a className="text-outline hover:text-primary transition-all text-sm" href="#">Produk Terbaru</a></li>
              <li><a className="text-outline hover:text-primary transition-all text-sm" href="#">Blog & Berita</a></li>
              <li><a className="text-outline hover:text-primary transition-all text-sm" href="#">Karir</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-on-surface">Bantuan</h4>
            <ul className="space-y-4">
              <li><a className="text-outline hover:text-primary transition-all text-sm" href="#">Hubungi Kami</a></li>
              <li><a className="text-outline hover:text-primary transition-all text-sm" href="#">Kebijakan Privasi</a></li>
              <li><a className="text-outline hover:text-primary transition-all text-sm" href="#">Syarat & Ketentuan</a></li>
              <li><a className="text-outline hover:text-primary transition-all text-sm" href="#">FAQ</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-on-surface">Newsletter</h4>
            <p className="text-outline text-sm">Dapatkan info promo dan koleksi terbaru langsung di email Anda.</p>
            <div className="flex gap-2">
              <input className="flex-1 bg-surface-container-highest border-none rounded-lg text-sm px-4 focus:ring-2 focus:ring-primary/50 text-on-surface outline-none" placeholder="Email Anda" type="email"/>
              <button className="bg-primary text-on-primary p-2 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 py-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4 text-outline text-xs">
          <p>© 2024 Atelier Indonesia. Hak Cipta Dilindungi.</p>
          <div className="flex gap-6">
            <Banknote className="w-6 h-6" />
            <CreditCard className="w-6 h-6" />
            <Wallet className="w-6 h-6" />
          </div>
        </div>
      </footer>
    </div>
  );
}
