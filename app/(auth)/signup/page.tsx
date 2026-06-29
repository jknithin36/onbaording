"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome to Athlos 👋
          </h1>
          <p className="text-sm text-muted-foreground">
            Create Your Free Account
          </p>
        </div>
        {/* Form */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="flex items-center gap-1.5">
              <User size={14} className="text-muted-foreground" />
              Full Name
            </Label>
            <Input id="name" placeholder="Nithin Kumar" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email" className="flex items-center gap-1.5">
              <Mail size={14} className="text-muted-foreground" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="nithinkumarjk1@gmail.com"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password" className="flex items-center gap-1.5">
              <Lock size={14} className="text-muted-foreground" />
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Min 8 characters"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="confirmPassword"
              className=" flex items-center gap-1.5"
            >
              <ShieldCheck size={14} className="text-muted-foreground" />
              Confirm password
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="Repeat your password"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
        </div>
        <Button className="w-full">
          {" "}
          <ArrowRight size={16} />
          Create Your Account
        </Button>
        <p className=" text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            className="text-foreground font-medium hover:underline"
            href={"/login"}
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
