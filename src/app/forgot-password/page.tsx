
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { useToast } from "@/hooks/use-toast";
import { Logo } from '@/components/shared/Logo';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleResetRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Basic validation
    if (!email) {
      toast({
        title: "Request Failed",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    // Simulate API call/sending reset link
    console.log('Password reset request for:', email);

    // Simulate a delay for network request
    setTimeout(() => {
      // Mock success
      toast({
        title: "Password Reset Link Sent (Mock)",
        description: `If an account exists for ${email}, you will receive reset instructions.`,
      });
      setIsLoading(false);
       setEmail(''); // Clear email field
    }, 1500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-secondary to-background p-4">
      <Card className="w-full max-w-md shadow-2xl border border-border">
        <CardHeader className="space-y-1 text-center">
           <div className="flex justify-center mb-6">
              <Logo size="lg" />
           </div>
          <CardTitle className="text-2xl font-bold text-foreground">Forgot Password?</CardTitle>
          <CardDescription>Enter your email to reset your Danhajiya portal password.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleResetRequest} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Sending...' : (
                <>
                   <FontAwesomeIcon icon={faEnvelope} className="mr-2 h-4 w-4" /> Send Reset Link
                </>
              )}
            </Button>
          </form>
        </CardContent>
         <CardFooter className="flex flex-col items-center space-y-2">
           <p className="text-xs text-muted-foreground">
             Remembered your password? <Link href="/login" passHref><span className="underline cursor-pointer hover:text-primary">Login here</span></Link>
          </p>
         </CardFooter>
      </Card>
    </div>
  );
}
