import Link from "next/link";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
            <Mail size={28} className="text-foreground" />
          </div>
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Check your inbox
          </h1>
          <p className="text-sm text-muted-foreground">
            We sent a verification link to your email address. Click the link to
            verify your account and get started.
          </p>
        </div>

        {/* Info */}
        <div className="bg-muted rounded-xl p-4 text-sm text-muted-foreground space-y-1">
          <p>Didn&apos;t get the email?</p>
          <p>Check your spam folder or resend the verification email.</p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button className="w-full">Resend verification email</Button>
          <Link
            href="/login"
            className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
