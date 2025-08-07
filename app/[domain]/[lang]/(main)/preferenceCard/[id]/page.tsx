"use client";

function Page({ params }: { params: { id: string; Slug: string } }) {
  return <div>{params.Slug}</div>;
}

export default Page;
