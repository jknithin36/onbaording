import { Check } from "lucide-react";

const steps = [
  { label: "Personal" },
  { label: "Education" },
  { label: "Professional" },
  { label: "Final" },
];

interface Props {
  currentStep: number;
}

export default function OnboardingSteps({ currentStep }: Props) {
  return (
    <div className="flex items-center gap-2">
      {steps.map((step, i) => {
        const isCompleted = i < currentStep;
        const isActive = i === currentStep;

        return (
          <div key={i} className="flex items-center gap-2">
            {/* Circle */}
            <div className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300 ${
                  isCompleted
                    ? "bg-foreground text-background"
                    : isActive
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {isCompleted ? <Check size={12} /> : i + 1}
              </div>

              {/* Label */}
              <span
                className={`text-xs font-medium hidden sm:block transition-colors duration-300 ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </div>

            {/* Connector */}
            {i < steps.length - 1 && (
              <div
                className={`h-px w-8 transition-all duration-300 ${
                  isCompleted ? "bg-foreground" : "bg-border"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
