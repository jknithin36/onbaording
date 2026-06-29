import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  User,
  Phone,
  MapPin,
  Home,
  Building,
  Hash,
  Globe,
  Calendar,
} from "lucide-react";

export default function OnboardingStep1() {
  return (
    <div className="space-y-4">
      {/* Full Name */}
      <div className="space-y-1.5">
        <Label htmlFor="name" className="flex items-center gap-1.5">
          <User size={14} className="text-muted-foreground" />
          Full Name
        </Label>
        <Input id="name" placeholder="John Doe" />
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <Label htmlFor="phone" className="flex items-center gap-1.5">
          <Phone size={14} className="text-muted-foreground" />
          Phone Number
        </Label>
        <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
      </div>

      {/* Street */}
      <div className="space-y-1.5">
        <Label htmlFor="street" className="flex items-center gap-1.5">
          <MapPin size={14} className="text-muted-foreground" />
          Street Address
        </Label>
        <Input id="street" placeholder="123 Main Street" />
      </div>

      {/* Apt */}
      <div className="space-y-1.5">
        <Label htmlFor="apt" className="flex items-center gap-1.5">
          <Home size={14} className="text-muted-foreground" />
          Apt / Suite
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Input id="apt" placeholder="Apt 4B" />
      </div>

      {/* City + ZIP */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="city" className="flex items-center gap-1.5">
            <Building size={14} className="text-muted-foreground" />
            City
          </Label>
          <Input id="city" placeholder="New York" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="zip" className="flex items-center gap-1.5">
            <Hash size={14} className="text-muted-foreground" />
            ZIP Code
          </Label>
          <Input id="zip" placeholder="10001" />
        </div>
      </div>

      {/* Country */}
      <div className="space-y-1.5">
        <Label htmlFor="country" className="flex items-center gap-1.5">
          <Globe size={14} className="text-muted-foreground" />
          Country
        </Label>
        <Input id="country" placeholder="United States" />
      </div>

      {/* DOB */}
      <div className="space-y-1.5">
        <Label htmlFor="dob" className="flex items-center gap-1.5">
          <Calendar size={14} className="text-muted-foreground" />
          Date of Birth
        </Label>
        <Input id="dob" type="date" />
      </div>
    </div>
  );
}
