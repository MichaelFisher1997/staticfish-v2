import { widget } from "../../chattybox.config.json";

const key = import.meta.env.PUBLIC_CHATTYBOX_KEY;

export const chattybox = key ? {
  key,
  script: "https://chattybox.ai/widget.js",
  apiOrigin: "https://adorable-woodpecker-629.convex.site",
  icon: widget.icon.url,
} : null;
