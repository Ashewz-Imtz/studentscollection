import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { LogOut, Settings, User } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function UserNav() {
  const userAvatar = PlaceHolderImages.find(
    (img) => img.id === 'user-avatar'
  );

  return (
    <div
      className={cn(
        'p-2 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:border-t group-data-[collapsible=icon]:border-sidebar-border'
      )}
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 p-2 h-auto"
          >
            <Avatar className="h-8 w-8">
              <AvatarImage
                src={userAvatar?.imageUrl}
                alt="User avatar"
                data-ai-hint={userAvatar?.imageHint}
              />
              <AvatarFallback>SC</AvatarFallback>
            </Avatar>
            <div className="text-left group-data-[collapsible=icon]:hidden">
              <p className="font-medium text-sm text-sidebar-foreground">
                Admin User
              </p>
              <p className="text-xs text-sidebar-foreground/70">
                admin@school.com
              </p>
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">Admin User</p>
              <p className="text-xs leading-none text-muted-foreground">
                admin@school.com
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
