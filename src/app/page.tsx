import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-semibold">Photo Deploy</h1>
      <p className="text-muted-foreground">Event photo sharing with anonymous face grouping.</p>
      <Button asChild>
        <Link href="/admin">Administration</Link>
      </Button>
    </main>
  );
}
