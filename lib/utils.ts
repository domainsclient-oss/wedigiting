import { createCn } from "cn/config";

/**
 * clsx + tailwind-merge, taught the site's five type steps so that
 * `text-body` (a size) never cancels `text-paper` (a colour).
 */
export const cn = createCn({
  extend: { classGroups: { "font-size": [{ text: ["small", "body", "lead", "head", "display"] }] } },
});
