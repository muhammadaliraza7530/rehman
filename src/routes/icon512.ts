import { createFileRoute } from "@tanstack/react-router";
import { ICON_512_PNG_BASE64 } from "@/lib/pwa-icons";
import { pngResponse } from "@/lib/pwa-icon-response";

export const Route = createFileRoute("/icon512")({
  server: { handlers: { GET: async () => pngResponse(ICON_512_PNG_BASE64) } },
});
