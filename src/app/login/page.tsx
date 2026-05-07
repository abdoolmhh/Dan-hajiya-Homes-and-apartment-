
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSignInAlt } from '@fortawesome/free-solid-svg-icons';
import { useToast } from "@/hooks/use-toast";
import { Logo } from '@/components/shared/Logo';

type Role = 'ceo' | 'admin' | 'agent' | 'staff' | 'client' | 'it' | 'legal' | 'marketing' | 'engineer' | '';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!email || !password || !role) {
      toast({
        title: "Login Failed",
        description: "Please fill in all fields and select a role.",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    console.log('Login attempt:', { email, role });

    setTimeout(() => {
      let redirectPath = '/';

      switch (role) {
        case 'ceo':
          redirectPath = '/dashboard/ceo';
          break;
        case 'admin':
          redirectPath = '/dashboard/admin';
          break;
        case 'client':
             redirectPath = '/dashboard';
             break;
        case 'agent':
        case 'staff':
            redirectPath = '/dashboard/staff';
            break;
        case 'engineer':
            redirectPath = '/dashboard/engineer';
            break;
        case 'it':
        case 'legal':
        case 'marketing':
            redirectPath = `/dashboard/${role}`;
            break;
        default:
             toast({
                title: "Login Successful (Mock)",
                description: `Redirecting...`,
             });
             break;
      }

        router.push(redirectPath);
        setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      <Card className="w-full max-w-md shadow-2xl border border-border">
        <CardHeader className="space-y-1 text-center">
           <div className="flex justify-center mb-6">
              <Logo size="lg" />
           </div>
          <CardTitle className="text-2xl font-bold text-foreground">Welcome Back!</CardTitle>
          <CardDescription>Login to the Danhajiya portal</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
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
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
             <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
               <Select
                  value={role}
                  onValueChange={(value) => setRole(value as Role)}
                  required
                  disabled={isLoading}
                >
                <SelectTrigger id="role" className="w-full">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ceo">CEO</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="client">Client</SelectItem>
                  <SelectItem value="agent">Agent</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                  <SelectItem value="engineer">Engineer</SelectItem>
                  <SelectItem value="it">IT Department</SelectItem>
                  <SelectItem value="legal">Legal Department</SelectItem>
                  <SelectItem value="marketing">Marketing Department</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
              {isLoading ? 'Logging in...' : (
                <>
                   <FontAwesomeIcon icon={faSignInAlt} className="mr-2 h-4 w-4" /> Login
                </>
              )}
            </Button>
          </form>
        </CardContent>
         <CardFooter className="flex flex-col items-center space-y-2">
           <p className="text-xs text-muted-foreground">
            Forgot password? <Link href="/forgot-password" passHref><span className="underline cursor-pointer hover:text-primary">Reset here</span></Link>
          </p>
          <p className="text-xs text-muted-foreground">
            Don't have an account? <Link href="/signup" passHref><span className="underline cursor-pointer hover:text-primary">Sign up</span></Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
