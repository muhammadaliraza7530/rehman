import { createFileRoute } from "@tanstack/react-router";
import { ICON_MASKABLE_512_PNG_BASE64 } from "@/lib/pwa-icons";
import { pngResponse } from "@/lib/pwa-icon-response";

export const Route = createFileRoute("/icon-maskable512")({
  server: { handlers: { GET: async () => pngResponse(ICON_MASKABLE_512_PNG_BASE64) } },
});
