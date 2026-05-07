
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger, // Added missing import
} from "@/components/ui/dropdown-menu"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSignOutAlt, faUser, faCog } from '@fortawesome/free-solid-svg-icons';
import { useRouter } from "next/navigation";

// Mock user data - replace with actual data fetching and context
const user = {
  name: "Current User",
  email: "user@estatevision.com",
  avatar: "https://lh3.googleusercontent.com/d/1CM0WXwjnp_Lda6pol4CqdzdMFmCNNkCq", // Danmama Logo
  initials: "DS" // Danmama SmartHomes
};

export default function UserProfileDropdown() {
   const router = useRouter();

  const handleLogout = () => {
    console.log("Logging out...");
    // In a real app, you'd clear session/token here
    router.push('/login');
  };

  const handleNavigate = (path: string) => {
    router.push(path);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="user avatar Danmama logo"/>
            <AvatarFallback>{user.initials}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => handleNavigate('/dashboard/profile')}>
                 <FontAwesomeIcon icon={faUser} className="mr-2 h-4 w-4" />
                <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleNavigate('/dashboard/settings')}>
               <FontAwesomeIcon icon={faCog} className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
           <FontAwesomeIcon icon={faSignOutAlt} className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
