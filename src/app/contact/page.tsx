import type { Metadata } from "next";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Contact — Start a Project with Nexora Studio",
  description: "Reach out directly to the Nexora Studio team — Abhijeet, Aryan, and Shrushti — to discuss your digital, video, production, or event project.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#141519] pt-16 text-[#faf8f4]">
      <ContactSection />
    </main>
  );
}
