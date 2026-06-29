import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GraduationCap, School, BookOpen, Calendar } from "lucide-react";

const educationLevels = [
  { label: "High School", value: "highschool" },
  { label: "Some College", value: "some-college" },
  { label: "Associate's", value: "associates" },
  { label: "Bachelor's", value: "bachelors" },
  { label: "Master's", value: "masters" },
  { label: "PhD", value: "phd" },
  { label: "Bootcamp", value: "bootcamp" },
  { label: "Self-taught", value: "self-taught" },
];

interface Props {
  selected: string;
  onSelect: (value: string) => void;
}

export default function OnboardingStep2({ selected, onSelect }: Props) {
  return (
    <div className="space-y-6">
      {/* Education Level */}
      <div className="space-y-1.5">
        <Label className="flex items-center gap-1.5">
          <GraduationCap size={14} className="text-muted-foreground" />
          Highest Education
        </Label>
        <Select value={selected} onValueChange={onSelect}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select your education level" />
          </SelectTrigger>
          <SelectContent side="bottom" position="popper" sideOffset={4}>
            {educationLevels.map((level) => (
              <SelectItem key={level.value} value={level.value}>
                {level.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* School Name */}
      <div className="space-y-1.5">
        <Label htmlFor="schoolName" className="flex items-center gap-1.5">
          <School size={14} className="text-muted-foreground" />
          School / University Name
        </Label>
        <Input id="schoolName" placeholder="Kent State University" />
      </div>

      {/* Course Name */}
      <div className="space-y-1.5">
        <Label htmlFor="courseName" className="flex items-center gap-1.5">
          <BookOpen size={14} className="text-muted-foreground" />
          Course / Major
        </Label>
        <Input id="courseName" placeholder="Computer Science" />
      </div>

      {/* Graduation Year */}
      <div className="space-y-1.5">
        <Label htmlFor="graduationYear" className="flex items-center gap-1.5">
          <Calendar size={14} className="text-muted-foreground" />
          Graduation Year
        </Label>
        <Input id="graduationYear" placeholder="2024" maxLength={4} />
      </div>
    </div>
  );
}
