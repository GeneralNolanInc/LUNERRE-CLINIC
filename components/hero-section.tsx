"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
    <section className="relative min-h-screen flex items-center bg-white overflow-visible">
      {/* 背景の色付き図形 */}
      <div 
        className="absolute left-0 w-[55%] h-full bg-[#eadec8]"
        style={{
          zIndex: 1
        }}
      ></div>

      {/* 背景画像 - 中央より右側に配置 */}
      <div className="absolute inset-0 flex items-center justify-end" style={{ zIndex: 2 }}>
        <div className="relative w-[75%] h-[75%] max-w-[1100px] mr-[5%]">
          <Image
            src="/hs_1.jpg"
            alt="Beauty Treatment"
            fill
            className="object-cover"
            priority
            quality={100}
          />
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="relative container mx-auto pl-4 md:pl-8 lg:pl-12 pr-6 md:pr-12 lg:pr-20 pt-20" style={{ zIndex: 10 }}>
        <div className="max-w-[700px]">
          {/* メインタイトル */}
          <div className="mb-8 -mt-32 md:-mt-40">
            <p 
              className="font-light tracking-wide mb-8 animate-fadeInUp text-4xl md:text-[64px]" 
              style={{ 
                color: '#ffffff',
                animationDelay: '0.2s',
                animationFillMode: 'both',
                letterSpacing: '0.02em'
              }}
            >
              "美しさ"に寄り添う
            </p>
            <h1 
              className="font-light tracking-wide mb-4 animate-fadeInUp text-4xl md:text-[64px]" 
              style={{ 
                color: '#ffffff',
                animationDelay: '0.4s',
                animationFillMode: 'both',
                letterSpacing: '0.02em'
              }}
            >
              ルネールクリニック
            </h1>
          </div>

          {/* キャッチコピー */}
          <div className="mb-10">
            <p 
              className="text-base md:text-lg font-light leading-loose max-w-[500px] animate-fadeInUp" 
              style={{ 
                color: '#ffffff',
                animationDelay: '0.6s',
                animationFillMode: 'both'
              }}
            >
              時代を超えて受け継がれる美の本質と
              最新のテクノロジーが織りなす、
              あなただけの美しさを見つける旅へ
            </p>
          </div>

        </div>
      </div>

      {/* 装飾的な要素 */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-amber-100 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-20 left-40 w-48 h-48 bg-orange-100 rounded-full opacity-20 blur-3xl"></div>
    </section>

    {/* 医療ダイエット・美肌治療セクション */}
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 左側：画像エリア */}
          <div className="space-y-6">
            {/* 上段の画像 */}
            <div className="relative h-48 md:h-64 overflow-hidden rounded-lg">
              <Image
                src="/S1_1.jpeg"
                alt="医療ダイエット"
                fill
                className="object-cover"
                quality={100}
              />
            </div>
            
            {/* 下段の画像 - PC版のみ表示 */}
            <div className="hidden md:block relative h-36 md:h-48 md:w-[300px] overflow-hidden rounded-lg ml-12">
              <Image
                src="/S1-2.jpeg"
                alt="美肌治療"
                fill
                className="object-cover brightness-110"
                quality={100}
              />
            </div>
          </div>

          {/* 右側：テキストコンテンツ */}
          <div className="space-y-8">
            <div>
              <h2 className="font-light mb-8" style={{ color: '#272727', fontSize: '36px', lineHeight: '1.5' }}>
                「医療ダイエット」と「美<br />
                肌治療」でトータルビュー<br />
                ティーを叶える。
              </h2>
            </div>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-base md:text-lg">
                ルネールクリニックは、「心と体、両方の美しさを整える」<br />
                ことを理念に、脱毛・美肌・痩身など<br />
                多彩なメニューを通じて、患者様一人ひとりの<br />
                美しさに寄り添います。<br />
                最新の医療機器と熟練のスタッフによる施術で、<br />
                安全かつ効果的に"なりたい自分"をサポート。
              </p>
              
              <p className="text-base md:text-lg">
                落ち着いた空間と丁寧なカウンセリングで、<br />
                初めての方も安心してご来院いただけます。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}