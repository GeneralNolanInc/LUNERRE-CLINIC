import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Train, Clock, Phone } from "lucide-react"

export function AccessSection() {
  return (
    <section id="access" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ACCESS
          </h2>
          <p className="text-lg text-gray-600">
            アクセス情報
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">クリニック情報</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">住所</p>
                      <p className="text-gray-600">〒150-0001</p>
                      <p className="text-gray-600">東京都渋谷区神宮前1-2-3</p>
                      <p className="text-gray-600">ルネールビル 5F</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Train className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">アクセス</p>
                      <p className="text-gray-600">JR山手線「原宿駅」徒歩5分</p>
                      <p className="text-gray-600">東京メトロ「明治神宮前駅」徒歩3分</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">診療時間</p>
                      <p className="text-gray-600">平日: 10:00 - 19:00</p>
                      <p className="text-gray-600">土日祝: 10:00 - 18:00</p>
                      <p className="text-gray-600">休診日: 水曜日</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">お問い合わせ</p>
                      <p className="text-gray-600">TEL: 03-1234-5678</p>
                      <p className="text-gray-600">Email: info@renoir-clinic.jp</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="h-full">
              <CardContent className="p-0 h-full">
                <div className="bg-gray-200 h-full min-h-[400px] rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Google Maps</p>
                    <p className="text-sm text-gray-400 mt-2">地図を表示</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}