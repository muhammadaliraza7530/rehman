import { createFileRoute } from "@tanstack/react-router";
import { ICON_192_PNG_BASE64 } from "@/lib/pwa-icons";
import { pngResponse } from "@/lib/pwa-icon-response";

export const Route = createFileRoute("/icon192")({
  server: { handlers: { GET: async () => pngResponse(ICON_192_PNG_BASE64) } },
});
