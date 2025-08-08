import { HeroSection } from "@/components/hero-section"
import { FeatureSection } from "@/components/feature-section"
import { TreatmentSection } from "@/components/treatment-section"
import { DoctorSection } from "@/components/doctor-section"
import { ReviewSection } from "@/components/review-section"
import { PriceSection } from "@/components/price-section"
import { ClinicSection } from "@/components/clinic-section"
import { AccessSection } from "@/components/access-section"
import { BookingForm } from "@/components/booking-form"

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeatureSection />
      <TreatmentSection />
      <DoctorSection />
      <ReviewSection />
      <PriceSection />
      <ClinicSection />
      <AccessSection />
      <BookingForm />
    </>
  )
}