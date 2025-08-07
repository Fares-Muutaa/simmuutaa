import { Mdx } from "@/components/mdx-components";
import { DocsPageHeader } from "@/components/page-header";
import { DocsPager } from "@/components/pager";
import { DashboardTableOfContents } from "@/components/toc";
// allDocuments
import { getTableOfContents } from "@/lib/toc";
import { allDocs } from "contentlayer/generated";
import { notFound } from "next/navigation";
import "@/styles/mdx.css";
import { Metadata } from "next";

interface DocPageProps {
  params: {
    slug: string[];
    lang?: Locale;
    domain?: string;
  };
}

async function getDocFromParams(params: { slug: string[] }) {
  const slug = params.slug?.join("/") || "";
  const doc = allDocs.find((doc: any) => doc.slugAsParams === slug);

  if (!doc) {
    null;
  }
  return doc;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: DocPageProps): Promise<Metadata> {
  const doc = await getDocFromParams(params);

  if (!doc) {
    return {};
  }

  return {
    title: doc.title,
    description: doc.description,
    // openGraph: {
    //     title: doc.title,
    //     description: doc.description,
    //     type: "article",
    //     url: absoluteUrl(doc.slug),
    //     images: [
    //         {
    //             url: ogUrl.toString(),
    //             width: 1200,
    //             height: 630,
    //             alt: doc.title,
    //         },
    //     ],
    // },
    // twitter: {
    //     card: "summary_large_image",
    //     title: doc.title,
    //     description: doc.description,
    //     images: [ogUrl.toString()],
    // },
  };
}

export async function generateStaticParams(): Promise<
  DocPageProps["params"][]
> {
  return allDocs.map((doc: any) => ({
    slug: doc.slugAsParams.split("/"),
  }));
}

export default async function DocPage({ params }: Readonly<DocPageProps>) {
  const doc = await getDocFromParams(params);

  if (!doc) {
    notFound();
  }

  const toc = await getTableOfContents(doc.body.raw);

  return (
    <main className="relative py-6 xl:grid xl:grid-cols-[1fr_300px] lg:gap-10 lg:py-10">
      <div className="mx-auto w-full min-w-0">
        <DocsPageHeader heading={doc.title} text={doc.description} />
        <Mdx code={doc.body.code} />
        <hr className="my-4 md:my-6" />
        <DocsPager doc={doc} />
      </div>
      <div className="hidden text-sm xl:block">
        <div className="sticky top-16 -mt-10 max-h-[calc(var(--vh)-4rem)] overflow-y-auto pt-10">
          <DashboardTableOfContents toc={toc} />
        </div>
      </div>
    </main>
  );
}
