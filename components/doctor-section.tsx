import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export function DoctorSection() {
  return (
    <section id="doctor" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            DIRECTOR
          </h2>
          <p className="text-lg text-gray-600">
            経験豊富な院長が責任を持って施術いたします
          </p>
        </div>

        <Card className="max-w-4xl mx-auto overflow-hidden">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="md:bg-gradient-to-br md:from-green-50 md:to-green-100 md:p-8 relative h-96 md:h-auto">
                <Image
                  src="/院長.jpg"
                  alt="院長 山田 太郎"
                  fill
                  className="object-contain md:object-cover"
                  quality={100}
                />
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  院長からのメッセージ
                </h3>
                <p className="text-gray-600 mb-6">
                  当院では、お一人おひとりの美しさを最大限に引き出すことを目指しています。
                  豊富な経験と最新の技術を駆使し、安全で効果的な治療をご提供いたします。
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">経歴</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• 東京医科大学医学部卒業</li>
                      <li>• 東京大学医学部附属病院 皮膚科</li>
                      <li>• 美容皮膚科専門医取得</li>
                      <li>• ルネールクリニック開院</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">資格・所属学会</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• 日本皮膚科学会認定 皮膚科専門医</li>
                      <li>• 日本美容皮膚科学会 正会員</li>
                      <li>• 日本レーザー医学会 認定医</li>
                      <li>• 日本抗加齢医学会 専門医</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}