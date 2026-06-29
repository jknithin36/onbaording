import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, FileText, CheckSquare } from "lucide-react";

const heardFromOptions = [
  { label: "Twitter / X", value: "twitter" },
  { label: "LinkedIn", value: "linkedin" },
  { label: "Google", value: "google" },
  { label: "Friend / Colleague", value: "friend" },
  { label: "YouTube", value: "youtube" },
  { label: "Newsletter", value: "newsletter" },
  { label: "Podcast", value: "podcast" },
  { label: "Other", value: "other" },
];

interface Props {
  selectedHeardFrom: string;
  agreedToTerms: boolean;
  onHeardFromSelect: (value: string) => void;
  onTermsToggle: () => void;
}

export default function OnboardingStep4({
  selectedHeardFrom,
  agreedToTerms,
  onHeardFromSelect,
  onTermsToggle,
}: Props) {
  return (
    <div className="space-y-6">
      {/* Heard From */}
      <div className="space-y-2">
        <Label className="flex items-center gap-1.5">
          <MessageSquare size={14} className="text-muted-foreground" />
          How did you hear about us?
        </Label>
        <div className="grid grid-cols-2 gap-2">
          {heardFromOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onHeardFromSelect(option.value)}
              className={`px-3 py-2.5 rounded-lg border text-sm font-medium text-left transition-all duration-200 ${
                selectedHeardFrom === option.value
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:border-foreground/50"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bio */}
      <div className="space-y-1.5">
        <Label htmlFor="bio" className="flex items-center gap-1.5">
          <FileText size={14} className="text-muted-foreground" />
          Short Bio
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Textarea
          id="bio"
          placeholder="Tell us a little about yourself..."
          className="resize-none"
          rows={3}
        />
      </div>

      {/* Terms */}
      <button
        type="button"
        onClick={onTermsToggle}
        className="flex items-start gap-3 w-full text-left"
      >
        <div
          className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
            agreedToTerms
              ? "bg-foreground border-foreground"
              : "border-border bg-background"
          }`}
        >
          {agreedToTerms && (
            <CheckSquare size={12} className="text-background" />
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          I agree to the{" "}
          <span className="text-foreground font-medium underline">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="text-foreground font-medium underline">
            Privacy Policy
          </span>
        </p>
      </button>
    </div>
  );
}
