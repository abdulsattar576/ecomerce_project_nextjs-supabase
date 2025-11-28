 "use client";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation";

const Footer = () => {
    const pathname=usePathname()
    if(pathname.startsWith('/admin')) return null
  return (
    <footer className="bg-indigo-600 text-white py-12 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* BRAND SECTION */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="flex items-center gap-3 mb-4">
            <Image 
              src="/logo.png" 
              width={45} 
              height={45} 
              alt="logo" 
              className="rounded-full" 
            />
            <h2 className="text-2xl font-bold">Fyndora</h2>
          </div>

          <p className="text-gray-200 text-sm">
            Your trusted destination for electronics, fashion, home essentials and more.
            Shop smart, shop with confidence.
          </p>

          {/* Socials */}
          <div className="flex gap-4 mt-4">
            <Link href="#"><Facebook className="w-6 h-6 hover:text-gray-300" /></Link>
            <Link href="#"><Instagram className="w-6 h-6 hover:text-gray-300" /></Link>
            <Link href="#"><Twitter className="w-6 h-6 hover:text-gray-300" /></Link>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="text-center lg:text-left">
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li><Link href="/products" className="hover:text-white">Shop All</Link></li>
            <li><Link href="/deals" className="hover:text-white">Deals</Link></li>
            <li><Link href="/cart" className="hover:text-white">Cart</Link></li>
            <li><Link href="/wishlist" className="hover:text-white">Wishlist</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        {/* CUSTOMER SERVICE */}
        <div className="text-center lg:text-left">
          <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li><Link href="/help" className="hover:text-white">Help Center</Link></li>
            <li><Link href="/returns" className="hover:text-white">Returns & Refunds</Link></li>
            <li><Link href="/shipping" className="hover:text-white">Shipping Info</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* CONTACT SECTION */}
        <div className="text-center lg:text-left">
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-gray-200 text-sm">

            <li className="flex items-center gap-2 justify-center lg:justify-start flex-wrap">
              <Mail className="w-5" /> 
              <span className="break-all">support@fyndora.com</span>
            </li>

            <li className="flex items-center gap-2 justify-center lg:justify-start flex-wrap">
              <Phone className="w-5" /> +92 300 1234567
            </li>

            <li className="flex items-center gap-2 justify-center lg:justify-start flex-wrap">
              <MapPin className="w-5" /> Karachi, Pakistan
            </li>

          </ul>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-indigo-400 mt-10 pt-6 text-center text-gray-300 text-sm">
        © {new Date().getFullYear()} Fyndora. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
