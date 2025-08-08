import Link from "next/link"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-amber-100/50 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="mb-6">
              <h3 className="text-xl font-light tracking-[0.2em] text-amber-700">RENOIR</h3>
              <p className="text-xs tracking-[0.15em] text-gray-600 mt-1">BEAUTY CLINIC</p>
            </div>
            <p className="text-sm text-gray-600 font-light leading-relaxed">
              美しさと健康を追求する
              <br />
              上質な美容医療クリニック
            </p>
          </div>

          <div>
            <h4 className="font-light text-gray-800 mb-6 tracking-wider">診療時間</h4>
            <div className="flex items-start space-x-2 text-gray-600">
              <Clock className="h-4 w-4 mt-0.5 text-amber-700" strokeWidth={1.5} />
              <div className="text-sm font-light">
                <p>平日: 10:00 - 19:00</p>
                <p>土日祝: 10:00 - 18:00</p>
                <p>休診日: 水曜日</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-light text-gray-800 mb-6 tracking-wider">お問い合わせ</h4>
            <div className="space-y-3 text-gray-600">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-amber-700" strokeWidth={1.5} />
                <span className="text-sm font-light">03-1234-5678</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-amber-700" strokeWidth={1.5} />
                <span className="text-sm font-light">info@renoir-clinic.jp</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-light text-gray-800 mb-6 tracking-wider">アクセス</h4>
            <div className="flex items-start space-x-2 text-gray-600">
              <MapPin className="h-4 w-4 mt-0.5 text-amber-700" strokeWidth={1.5} />
              <div className="text-sm font-light">
                <p>〒150-0001</p>
                <p>東京都渋谷区神宮前1-2-3</p>
                <p>ルネールビル 5F</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-100/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-xs font-light tracking-wider">
              © 2024 Renoir Beauty Clinic. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-500 hover:text-amber-700 text-xs font-light tracking-wider transition-colors">
                プライバシーポリシー
              </Link>
              <Link href="/terms" className="text-gray-500 hover:text-amber-700 text-xs font-light tracking-wider transition-colors">
                利用規約
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}