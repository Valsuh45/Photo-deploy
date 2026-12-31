import { Suspense } from "react";

async function GalleryPlaceholder({ params }: Pick<PageProps<"/e/[slug]">, "params">) {
  const { slug } = await params;
  return (
    <>
      <h1 className="text-2xl font-semibold break-words">{slug}</h1>
      <p className="text-muted-foreground">The event gallery is not built yet.</p>
    </>
  );
}

export default function EventPage({ params }: PageProps<"/e/[slug]">) {
  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <Suspense fallback={<p>Loading…</p>}>
        <GalleryPlaceholder params={params} />
      </Suspense>
    </main>
  );
}
