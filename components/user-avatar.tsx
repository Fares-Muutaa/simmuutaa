import { Icons } from "@/components/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AvatarProps } from "@radix-ui/react-avatar";
import { User } from "next-auth";

interface UserAvatarProps extends AvatarProps {
  user: Pick<User, "image" | "name">;
}

export function UserAvatar({ user, ...props }: UserAvatarProps) {
  return (
    <Avatar {...props}>
      {user.image ? (
        <AvatarImage className="outline-none" alt="Picture" src={user.image} />
      ) : (
        <AvatarFallback className="outline-none">
          <span className="sr-only">{user.name}</span>
          <Icons.user className="h-4 w-4 outline-none" />
        </AvatarFallback>
      )}
    </Avatar>
  );
}
