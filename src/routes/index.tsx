import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

const TARGET = "https://3bi.io/calendar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "3ʙɪ Calendar" },
      { name: "description", content: "Redirecting to 3ʙɪ Calendar." },
      { property: "og:title", content: "3ʙɪ Calendar" },
      { property: "og:description", content: "Redirecting to 3ʙɪ Calendar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { httpEquiv: "refresh", content: `0; url=${TARGET}` },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace(TARGET);
  }, []);
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background text-center text-foreground">
      <p className="text-lg">Taking you to 3ʙɪ Calendar…</p>
      <a href={TARGET} className="text-sm text-muted-foreground underline">
        Continue to 3ʙɪ Calendar
      </a>
    </main>
  );
}
