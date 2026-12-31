
"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const onboardingData = [
  {
    image: "/images/onboarding/onboarding_welcome.jpg",
    title: "Landslide Awareness",
    description:
      "Understand landslide risks and learn why monitoring the environment is important for safer communities.",
  },
  {
    image: "/images/onboarding/onboarding_monitoring.jpg",
    title: "Smart Monitoring",
    description:
      "Monitor environmental conditions such as soil moisture and rainfall to understand potential landslide risks.",
  },
  {
    image: "/images/onboarding/onboarding_alerts.jpg",
    title: "Early Warnings",
    description:
      "Receive timely alerts and stay informed about potential risks to help protect yourself and your community.",
  },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);

  const router = useRouter();

  const currentData = onboardingData[currentStep];

  // Calculate progress percentage
  const progress =
    ((currentStep + 1) / onboardingData.length) * 100;

  // Go to next screen
  const handleNext = () => {
    if (currentStep < onboardingData.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push("/login");
    }
  };

  // Go to previous screen
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Skip onboarding
  const handleSkip = () => {
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-[#FAFAF8] flex flex-col items-center justify-center px-6 relative">

      {/* Skip Button */}
      <Button
        variant="ghost"
        onClick={handleSkip}
        className="absolute top-16 right-[12%] text-[#163D2B] text-xl font-normal hover:bg-transparent"
      >
        Skip
      </Button>

      {/* Onboarding Content */}
      <div className="flex flex-col items-center text-center w-full max-w-4xl">

        {/* Illustration */}
        <Image
          src={currentData.image}
          alt={currentData.title}
          width={340}
          height={310}
          priority
          className="object-contain"
        />

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold text-[#163D2B] mt-2">
          {currentData.title}
        </h1>

        {/* Description */}
        <p className="text-lg md:text-2xl text-[#163D2B] mt-2 max-w-3xl">
          {currentData.description}
        </p>

        {/* Progress Bar */}
        <div className="w-full max-w-2xl mt-8">

          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">

            <div
              className="h-full bg-[#163D2B] rounded-full transition-all duration-700 ease-in-out"
              style={{ width: `${progress}%` }}
            />

          </div>

          <p className="text-sm text-[#163D2B] text-right mt-2">
            {currentStep + 1} of {onboardingData.length}
          </p>

        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between w-full max-w-2xl mt-4">

          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="text-[#163D2B] text-xl font-normal disabled:text-gray-400 hover:bg-transparent"
          >
            Back
          </Button>

          {/* Next Button */}
          <Button
            onClick={handleNext}
            className="w-48 h-16 rounded-full bg-[#163D2B] text-white text-lg font-semibold hover:bg-[#20563D]"
          >
            {currentStep === onboardingData.length - 1
              ? "Get Started"
              : "Next"}
          </Button>

        </div>

      </div>

    </main>
  );
}