import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const priceList = [
  {
    category: "人気メニュー",
    items: [
      { name: "シミ取りレーザー（1個）", price: "¥5,000" },
      { name: "ボトックス注射（額）", price: "¥30,000" },
      { name: "ヒアルロン酸注入（1本）", price: "¥50,000" },
      { name: "医療脱毛（全身）", price: "¥60,000" },
      { name: "HIFU（全顔）", price: "¥80,000" }
    ]
  },
  {
    category: "レーザー治療",
    items: [
      { name: "レーザートーニング", price: "¥15,000" },
      { name: "フォトフェイシャル", price: "¥20,000" },
      { name: "ピコレーザー", price: "¥30,000" },
      { name: "CO2レーザー", price: "¥10,000〜" }
    ]
  },
  {
    category: "注入治療",
    items: [
      { name: "ボトックス（目尻）", price: "¥20,000" },
      { name: "ボトックス（エラ）", price: "¥40,000" },
      { name: "ヒアルロン酸（涙袋）", price: "¥30,000" },
      { name: "ヒアルロン酸（鼻）", price: "¥60,000" }
    ]
  },
  {
    category: "その他の施術",
    items: [
      { name: "ピーリング", price: "¥10,000" },
      { name: "イオン導入", price: "¥8,000" },
      { name: "美白点滴", price: "¥12,000" },
      { name: "プラセンタ注射", price: "¥3,000" }
    ]
  }
]

export function PriceSection() {
  return (
    <section id="price" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            PRICE LIST
          </h2>
          <p className="text-lg text-gray-600">
            明確で分かりやすい料金体系
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {priceList.map((category, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle style={{ color: '#9d8659' }}>{category.category}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex justify-between items-center py-2 border-b last:border-0">
                      <span className="text-gray-700">{item.name}</span>
                      <span className="font-semibold text-gray-900">{item.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}