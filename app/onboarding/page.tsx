"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import OnboardingLeftPanel from "@/components/onboarding-left-panel";
import OnboardingSteps from "@/components/onboarding-steps";
import OnboardingStep1 from "@/components/onboarding-step1";
import OnboardingStep2 from "@/components/onboarding-step2";
import OnboardingStep3 from "@/components/onboarding-step3";
import OnboardingStep4 from "@/components/onboarding-step4";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";

const stepTitles = [
  { title: "Personal Information", sub: "Tell us a bit about yourself" },
  { title: "Education", sub: "Your academic background" },
  { title: "Professional", sub: "What do you do?" },
  { title: "Final Details", sub: "Almost done!" },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);

  // step 2 state
  const [education, setEducation] = useState("");

  // step 3 state
  const [role, setRole] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [useCases, setUseCases] = useState<string[]>([]);

  // step 4 state
  const [heardFrom, setHeardFrom] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  function handleNext() {
    setDirection(1);
    setCurrentStep((s) => s + 1);
  }

  function handleBack() {
    setDirection(-1);
    setCurrentStep((s) => s - 1);
  }

  function handleUseCaseToggle(value: string) {
    setUseCases((prev) =>
      prev.includes(value) ? prev.filter((u) => u !== value) : [...prev, value],
    );
  }

  const isLastStep = currentStep === 3;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel */}
      <OnboardingLeftPanel currentStep={currentStep} />

      {/* Right Panel */}
      <div className="flex-1 flex flex-col justify-center p-8 lg:p-16 overflow-y-auto">
        <div className="w-full max-w-md mx-auto space-y-8">
          {/* Step indicator */}
          <OnboardingSteps currentStep={currentStep} />

          {/* Step title */}
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              {stepTitles[currentStep].title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {stepTitles[currentStep].sub}
            </p>
          </div>

          {/* Step content */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              initial={{ opacity: 0, x: direction * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -30 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 0 && <OnboardingStep1 />}
              {currentStep === 1 && (
                <OnboardingStep2 selected={education} onSelect={setEducation} />
              )}
              {currentStep === 2 && (
                <OnboardingStep3
                  selectedRole={role}
                  selectedSize={companySize}
                  selectedUseCases={useCases}
                  onRoleSelect={setRole}
                  onSizeSelect={setCompanySize}
                  onUseCaseToggle={handleUseCaseToggle}
                />
              )}
              {currentStep === 3 && (
                <OnboardingStep4
                  selectedHeardFrom={heardFrom}
                  agreedToTerms={agreedToTerms}
                  onHeardFromSelect={setHeardFrom}
                  onTermsToggle={() => setAgreedToTerms((v) => !v)}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-4">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              <ArrowLeft size={16} />
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={isLastStep && !agreedToTerms}
            >
              {isLastStep ? "Get started" : "Next"}
              <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
