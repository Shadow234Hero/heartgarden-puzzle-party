import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Be-Intehaan — for Priji" },
      { name: "description", content: "A birthday love story for Priji, full of puzzles, photos and letters from Omm." },
      { property: "og:title", content: "Be-Intehaan — for Priji" },
      { property: "og:description", content: "A birthday love story for Priji, full of puzzles, photos and letters." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/be/index.html"
      title="Be-Intehaan"
      className="fixed inset-0 h-screen w-screen border-0"
      allow="autoplay"
    />
  );
}
