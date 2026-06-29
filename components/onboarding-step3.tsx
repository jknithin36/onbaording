import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Briefcase, Building, Users } from "lucide-react";

const roles = [
  { label: "Student", value: "student" },
  { label: "Developer", value: "developer" },
  { label: "Designer", value: "designer" },
  { label: "Product Manager", value: "product" },
  { label: "Founder", value: "founder" },
  { label: "Manager", value: "manager" },
  { label: "Freelancer", value: "freelancer" },
  { label: "Other", value: "other" },
];

const companySizes = [
  { label: "Just me", value: "1" },
  { label: "2–10", value: "2-10" },
  { label: "11–50", value: "11-50" },
  { label: "51–200", value: "51-200" },
  { label: "201–500", value: "201-500" },
  { label: "500+", value: "500+" },
];

const useCases = [
  "Web App",
  "Mobile App",
  "SaaS",
  "E-commerce",
  "Portfolio",
  "API",
  "AI Product",
  "Other",
];

interface Props {
  selectedRole: string;
  selectedSize: string;
  selectedUseCases: string[];
  onRoleSelect: (value: string) => void;
  onSizeSelect: (value: string) => void;
  onUseCaseToggle: (value: string) => void;
}

export default function OnboardingStep3({
  selectedRole,
  selectedSize,
  selectedUseCases,
  onRoleSelect,
  onSizeSelect,
  onUseCaseToggle,
}: Props) {
  return (
    <div className="space-y-6">
      {/* Role */}
      <div className="space-y-2">
        <Label className="flex items-center gap-1.5">
          <Briefcase size={14} className="text-muted-foreground" />
          Your Role
        </Label>
        <div className="grid grid-cols-2 gap-2">
          {roles.map((role) => (
            <button
              key={role.value}
              type="button"
              onClick={() => onRoleSelect(role.value)}
              className={`px-3 py-2.5 rounded-lg border text-sm font-medium text-left transition-all duration-200 ${
                selectedRole === role.value
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:border-foreground/50"
              }`}
            >
              {role.label}
            </button>
          ))}
        </div>
      </div>

      {/* Company */}
      <div className="space-y-1.5">
        <Label htmlFor="company" className="flex items-center gap-1.5">
          <Building size={14} className="text-muted-foreground" />
          Company / Organization
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Input id="company" placeholder="Acme Inc." />
      </div>

      {/* Company Size */}
      <div className="space-y-2">
        <Label className="flex items-center gap-1.5">
          <Users size={14} className="text-muted-foreground" />
          Company Size
        </Label>
        <div className="grid grid-cols-3 gap-2">
          {companySizes.map((size) => (
            <button
              key={size.value}
              type="button"
              onClick={() => onSizeSelect(size.value)}
              className={`px-3 py-2.5 rounded-lg border text-sm font-medium text-center transition-all duration-200 ${
                selectedSize === size.value
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:border-foreground/50"
              }`}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      {/* Use Cases */}
      <div className="space-y-2">
        <Label className="flex items-center gap-1.5">
          What are you building?
          <span className="text-muted-foreground font-normal">
            (select all that apply)
          </span>
        </Label>
        <div className="flex flex-wrap gap-2">
          {useCases.map((uc) => (
            <button
              key={uc}
              type="button"
              onClick={() => onUseCaseToggle(uc)}
              className={`px-3 py-1.5 rounded-full border text-sm font-medium transition-all duration-200 ${
                selectedUseCases.includes(uc)
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:border-foreground/50"
              }`}
            >
              {uc}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
