import { Group } from "@/app/[domain]/[lang]/(main)/healthsystem/groups/page";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import Link from "next/link";
import { Icons } from "../icons";
import { PostOperations } from "./GroupOperation";

interface GroupItemProps {
  group: Group;
}

export function PostItem({ group }: Readonly<GroupItemProps>) {
  const date = new Date(group.createdAt);

  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedDate = new Intl.DateTimeFormat("en-US", options).format(date);

  return (
    <div className="flex items-center justify-between p-4">
      <div className="grid grid-cols-2 gap-0">
        <div>
          {group.picture ? (
            <Image
              className="h-20 w-20	justify-start rounded-lg object-cover"
              alt="group post"
              src={group.picture}
              width={250}
              height={250}
            />
          ) : (
            <Icons.group className="mt-5 w-[100px]" size={40} />
          )}
        </div>
        <div className="mt-4">
          <div>
            <Link
              href={`/healthsystem/groups/${group.id}`}
              className="text-lg font-semibold  hover:underline"
            >
              {group.name}
            </Link>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{group.description}</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">{formattedDate}</p>
        </div>
      </div>

      <PostOperations
        group={{
          id: group.id,
          name: group.name,
          picture: group.picture,
          description: group.description,
          createdAt: group.createdAt,
        }}
      />
    </div>
  );
}

PostItem.Skeleton = function PostItemSkeleton() {
  return (
    <div className="p-4">
      <div className="space-y-3">
        <Skeleton className="h-5 w-2/5" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </div>
  );
};
