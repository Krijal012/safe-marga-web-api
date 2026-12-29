import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAF8] flex flex-col items-center justify-center px-6">

      {/* SafeMarga Logo */}
      <Image src="/images/logo.png" alt="SafeMarga Logo" width={300} height={220} className="object-contain" />

      {/* Slogan */}
      <p className="text-[#163D2B] text-lg md:text-x1 font-semibold mt-8 text-center">
        Monitoring Today. Protecting Tomorrow
        </p>

        {/* Button */}
      <Button 
      render={<Link href="/onboarding" />}
      className="mt-14 w-64 md:w-84 h-16 rounded-full bg-[#163D2B] text-white text-lg font-semibold hover:bg-[#20563D]"
      >
        Get Started
        </Button>
    </main>
  );
}