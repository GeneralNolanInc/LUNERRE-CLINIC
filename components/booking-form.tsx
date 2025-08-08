"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock } from "lucide-react"

export function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    treatment: "",
    date: "",
    time: "",
    notes: ""
  })

  const treatments = [
    "シミ取りレーザー",
    "ボトックス注射",
    "ヒアルロン酸注入",
    "医療脱毛",
    "HIFU",
    "ピーリング",
    "その他"
  ]

  const timeSlots = [
    "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "14:00", "14:30",
    "15:00", "15:30", "16:00", "16:30",
    "17:00", "17:30", "18:00", "18:30"
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("予約データ:", formData)
    alert("予約フォームが送信されました。実際の実装では、ここでStripe決済とデータベース保存を行います。")
  }

  return (
    <section className="py-20" style={{ background: 'linear-gradient(to bottom, white, #f0e9da)' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            RESERVATION
          </h2>
          <p className="text-lg text-gray-600">
            無料カウンセリング予約
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>予約フォーム</CardTitle>
            <CardDescription>
              下記フォームに必要事項をご入力ください
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">お名前 *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">電話番号 *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">メールアドレス *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div>
                <Label htmlFor="treatment">ご希望の施術 *</Label>
                <Select
                  value={formData.treatment}
                  onValueChange={(value) => setFormData({...formData, treatment: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="施術を選択してください" />
                  </SelectTrigger>
                  <SelectContent>
                    {treatments.map((treatment) => (
                      <SelectItem key={treatment} value={treatment}>
                        {treatment}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">希望日 *</Label>
                  <div className="relative">
                    <Input
                      id="date"
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="pl-10"
                    />
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="time">希望時間 *</Label>
                  <Select
                    value={formData.time}
                    onValueChange={(value) => setFormData({...formData, time: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="時間を選択" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="notes">ご要望・ご質問</Label>
                <Textarea
                  id="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="ご要望やご質問がございましたらご記入ください"
                />
              </div>

              <Button type="submit" className="w-full bg-[#8b6f47] hover:bg-[#73593a] text-white px-8 py-2 text-sm tracking-wider transition-all duration-300 border border-[#8b6f47] hover:border-[#73593a] shadow-md">
                予約を確定する
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}