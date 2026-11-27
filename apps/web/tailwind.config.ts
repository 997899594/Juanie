import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "./index.html",
    "../../packages/ui/src/**/*.{vue,js,ts,jsx,tsx}",
  ],
} satisfies Config;
