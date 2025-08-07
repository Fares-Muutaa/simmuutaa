import { DocsPageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { allPosts, Post } from "contentlayer/generated";
import Link from "next/link";

function PostCard(post: Post) {
  return (
    <div className="mb-8">
      <div
        className="leading-9 [&:not(:first-child)]:mt-6  "
        dangerouslySetInnerHTML={{ __html: post.body.html }}
      />
    </div>
  );
}
export const dynamic = "force-dynamic";

export default function Home() {
  const posts = allPosts;

  return (
    <main className="relative py-6 xl:grid xl:grid-cols-[1fr_300px] lg:gap-10 lg:py-10">
      <Link
        href="/dashboard"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "absolute right-4 top-4 md:right-8 md:top-8",
        )}
      >
        <>
          Go to Dashboard
          <Icons.chevronRight className="ml-2 h-4 w-4" />
        </>
      </Link>

      {posts.map((post: any, idx: number) => (
        <div key={idx}>
          <div className="mx-auto w-full min-w-0">
            <DocsPageHeader
              heading={post.title}
              text={post.description}
              className="mt-4 px-4 py-2 text-sm font-medium"
            />
          </div>
          <div className="hidden text-sm xl:block">
            <div className="sticky top-16 -mt-10 max-h-[calc(var(--vh)-4rem)] overflow-y-auto pt-10">
              <PostCard {...post} />
            </div>
          </div>
        </div>
      ))}
    </main>
  );
}
