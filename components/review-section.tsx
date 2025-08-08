import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

const reviews = [
  {
    name: "A.K様",
    age: "30代",
    treatment: "シミ取りレーザー",
    rating: 5,
    comment: "長年悩んでいたシミがきれいになくなりました。カウンセリングも丁寧で、安心して施術を受けることができました。"
  },
  {
    name: "M.T様",
    age: "40代",
    treatment: "ボトックス注射",
    rating: 5,
    comment: "額のしわが気になっていましたが、自然な仕上がりで大満足です。痛みもほとんどなく、施術時間も短かったです。"
  },
  {
    name: "Y.S様",
    age: "20代",
    treatment: "医療脱毛",
    rating: 5,
    comment: "他のクリニックと比べて料金が良心的で、効果も実感できています。スタッフの方も親切で通いやすいです。"
  },
  {
    name: "K.H様",
    age: "50代",
    treatment: "HIFU",
    rating: 5,
    comment: "たるみが改善され、周りから若くなったと言われるようになりました。定期的に通いたいと思います。"
  }
]

export function ReviewSection() {
  return (
    <section id="voice" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            VOICE
          </h2>
          <p className="text-lg text-gray-600">
            実際に施術を受けられた方の声
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <Card key={index} className="hover:shadow-lg transition">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-semibold text-gray-900">{review.name}</p>
                    <p className="text-sm text-gray-500">{review.age} / {review.treatment}</p>
                  </div>
                  <div className="flex">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {review.comment}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Button 
            variant="outline" 
            size="lg"
            className="px-8 py-3 text-base"
          >
            さらにレビューを見る
          </Button>
        </div>
      </div>
    </section>
  )
}