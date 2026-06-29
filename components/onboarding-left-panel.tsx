"use client";

import { motion, AnimatePresence } from "motion/react";

interface Step {
  tagline: string;
  sub: string;
}

const steps: Step[] = [
  {
    tagline: "Let's get to know you",
    sub: "Tell us a bit about yourself so we can personalize your experience.",
  },
  {
    tagline: "Your background shapes your journey",
    sub: "Help us understand your educational background.",
  },
  {
    tagline: "What are you building?",
    sub: "Tell us about your professional life and what you're working on.",
  },
  {
    tagline: "Almost there",
    sub: "Just a few final details and you're all set.",
  },
];

const gradientThemes = [
  {
    base: "bg-emerald-50",
    blobs: [
      "-left-24 -top-24 size-[30rem] bg-lime-300/80",
      "-right-32 top-20 size-[28rem] bg-orange-300/70",
      "-bottom-32 left-12 size-[30rem] bg-yellow-200/80",
      "-bottom-20 -right-20 size-[26rem] bg-green-400/55",
    ],
  },
  {
    base: "bg-violet-50",
    blobs: [
      "-left-28 top-4 size-[30rem] bg-violet-400/70",
      "-right-24 -top-20 size-[28rem] bg-purple-300/65",
      "bottom-12 right-2 size-[26rem] bg-indigo-300/65",
      "-bottom-28 left-4 size-[30rem] bg-fuchsia-300/55",
    ],
  },
  {
    base: "bg-rose-50",
    blobs: [
      "-left-24 -top-20 size-[29rem] bg-rose-200/90",
      "-right-28 top-8 size-[30rem] bg-pink-300/70",
      "-bottom-28 -left-12 size-[32rem] bg-fuchsia-200/70",
      "-bottom-16 right-4 size-[25rem] bg-orange-200/65",
    ],
  },
  {
    base: "bg-sky-50",
    blobs: [
      "-left-24 -top-24 size-[31rem] bg-cyan-300/75",
      "-right-28 top-10 size-[29rem] bg-blue-400/65",
      "-bottom-24 left-0 size-[30rem] bg-teal-300/70",
      "-bottom-20 -right-20 size-[27rem] bg-violet-300/60",
    ],
  },
];

interface Props {
  currentStep: number;
}

export default function OnboardingLeftPanel({ currentStep }: Props) {
  const step = steps[currentStep];

  return (
    <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden p-12 text-slate-950 lg:flex">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className={`absolute inset-0 ${gradientThemes[currentStep].base}`}
        >
          {gradientThemes[currentStep].blobs.map((blob, index) => (
            <div
              key={index}
              className={`absolute rounded-full blur-[90px] ${blob}`}
            />
          ))}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />
        </motion.div>
      </AnimatePresence>

      {/* Logo */}
      <div className="relative z-10 flex items-center">
        <span className="text-lg font-bold tracking-tight">Athlos</span>
      </div>

      {/* Tagline */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep + "-text"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="relative z-10 mt-auto space-y-2"
        >
          <h2 className="text-2xl font-semibold tracking-tight">
            {step.tagline}
          </h2>
          <p className="max-w-md text-sm text-slate-700">{step.sub}</p>
        </motion.div>
      </AnimatePresence>

      {/* Step dots */}
      <div className="relative z-10 mt-8 flex gap-2">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentStep ? "w-6 bg-slate-950" : "w-1.5 bg-slate-950/25"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
