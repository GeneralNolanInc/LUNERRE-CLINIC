import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const treatments = [
  {
    category: "シミ・そばかす",
    items: [
      { name: "レーザートーニング", price: "¥15,000〜", duration: "30分" },
      { name: "フォトフェイシャル", price: "¥20,000〜", duration: "45分" },
      { name: "ピコレーザー", price: "¥30,000〜", duration: "60分" }
    ]
  },
  {
    category: "しわ・たるみ",
    items: [
      { name: "ボトックス注射", price: "¥30,000〜", duration: "15分" },
      { name: "ヒアルロン酸注入", price: "¥50,000〜", duration: "30分" },
      { name: "HIFU（ハイフ）", price: "¥80,000〜", duration: "90分" }
    ]
  },
  {
    category: "美肌・美白",
    items: [
      { name: "ピーリング", price: "¥10,000〜", duration: "30分" },
      { name: "イオン導入", price: "¥8,000〜", duration: "20分" },
      { name: "美白点滴", price: "¥12,000〜", duration: "30分" }
    ]
  },
  {
    category: "医療脱毛",
    items: [
      { name: "全身脱毛", price: "¥60,000〜", duration: "120分" },
      { name: "VIO脱毛", price: "¥20,000〜", duration: "45分" },
      { name: "顔脱毛", price: "¥15,000〜", duration: "30分" }
    ]
  }
]

export function TreatmentSection() {
  return (
    <section id="treatment" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            TREATMENT
          </h2>
          <p className="text-lg text-gray-600">
            お悩みに合わせた最適な施術をご提案
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {treatments.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition">
              <CardHeader>
                <Badge className="w-fit mb-2" style={{ backgroundColor: 'rgba(157, 134, 89, 0.2)', color: '#9d8659' }}>
                  {category.category}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="border-b last:border-0 pb-4 last:pb-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-gray-900">{item.name}</h4>
                          <p className="text-sm text-gray-500 mt-1">施術時間: {item.duration}</p>
                        </div>
                        <p className="text-lg font-semibold" style={{ color: '#9d8659' }}>{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* 事例紹介ボタン */}
        <div className="text-center mt-12">
          <Button className="bg-[#8b6f47] hover:bg-[#73593a] text-white px-8 py-2 text-sm tracking-wider transition-all duration-300 border border-[#8b6f47] hover:border-[#73593a] shadow-md">
            事例紹介を見る
          </Button>
        </div>
      </div>
    </section>
  )
}