import AboutTemplate from "work/components/ui/about-template";
import image from "@/assets/images/works/idt.webp";

export default function About() {
  return (
    <AboutTemplate
      imageSrc={image.src}
      period={{
        startDate: "2025-08-26",
        endDate: "2027-01-29",
      }}
      link={{
        href: "https://www.idt.net/",
      }}
    >
      <p>
        For four decades IDT Corporation has pioneered technologies and services that enable people and businesses around the world to communicate and share more easily and intelligently. Today we are a global provider of AI-powered fintech, payment services, and communications solutions through our flagship brands: National Retail Solutions (NRS), net2phone, BOSS Money, BOSS Revolution, IDT Global, IDT Express and Zendit.
      </p>
    </AboutTemplate>
  );
}
