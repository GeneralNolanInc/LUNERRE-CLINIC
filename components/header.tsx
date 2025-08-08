"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200/20 shadow-sm">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20 md:h-24">
          <Link href="/" className="flex items-center -ml-4 md:-ml-8 lg:-ml-12">
            <Image
              src="/ロゴ_ルネール(透過).png"
              alt="ルネールクリニック"
              width={220}
              height={80}
              className="h-14 md:h-20 w-auto"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-8 ml-auto">
            <Link href="#feature" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 text-sm tracking-wider font-medium">
              特徴
            </Link>
            <Link href="#treatment" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 text-sm tracking-wider font-medium">
              施術メニュー
            </Link>
            <Link href="#doctor" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 text-sm tracking-wider font-medium">
              医師紹介
            </Link>
            <Link href="#voice" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 text-sm tracking-wider font-medium">
              お客様の声
            </Link>
            <Link href="#price" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 text-sm tracking-wider font-medium">
              料金
            </Link>
            <Link href="#access" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 text-sm tracking-wider font-medium">
              アクセス
            </Link>
          </nav>

          <div className="hidden md:block ml-4">
            <Button className="bg-[#8b6f47] hover:bg-[#73593a] text-white px-8 py-2 text-sm tracking-wider transition-all duration-300 border border-[#8b6f47] hover:border-[#73593a] shadow-md">
              WEB予約
            </Button>
          </div>

          <button
            className="md:hidden text-[#8b6f47]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden py-6 border-t border-gray-200/20">
            <div className="flex flex-col space-y-4">
              <Link href="#feature" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 py-2 text-sm tracking-wider font-medium">
                特徴
              </Link>
              <Link href="#treatment" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 py-2 text-sm tracking-wider font-medium">
                施術メニュー
              </Link>
              <Link href="#doctor" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 py-2 text-sm tracking-wider font-medium">
                医師紹介
              </Link>
              <Link href="#voice" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 py-2 text-sm tracking-wider font-medium">
                お客様の声
              </Link>
              <Link href="#price" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 py-2 text-sm tracking-wider font-medium">
                料金
              </Link>
              <Link href="#access" className="text-[#5a4a3a] hover:text-[#8b6f47] transition-colors duration-300 py-2 text-sm tracking-wider font-medium">
                アクセス
              </Link>
              <Button className="bg-[#8b6f47] hover:bg-[#73593a] text-white w-full mt-4 tracking-wider">
                WEB予約
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}