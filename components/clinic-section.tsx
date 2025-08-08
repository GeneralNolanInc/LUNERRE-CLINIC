import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export function ClinicSection() {
  const clinicImages = [
    { src: "/紹介_受付.png", alt: "受付", label: "受付" },
    { src: "/紹介_待合室.png", alt: "待合室", label: "待合室" },
    { src: "/紹介_院内.png", alt: "診察室", label: "診察室" },
    { src: "/紹介_お直し部屋.png", alt: "パウダールーム", label: "パウダールーム" }
  ]

  return (
    <section id="clinic" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            CLINIC
          </h2>
          <p className="text-lg text-gray-600">
            クリニック施設のご紹介
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {clinicImages.map((item, index) => (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-64">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    quality={100}
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600 text-center">
                    {item.label}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}