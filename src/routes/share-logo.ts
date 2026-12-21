import { createFileRoute } from "@tanstack/react-router";
import { shareLogoResponse } from "@/lib/share-logo";

export const Route = createFileRoute("/share-logo")({
  server: { handlers: { GET: async () => shareLogoResponse() } },
});
