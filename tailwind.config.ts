import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { brand: { green: "#064e3b", deep: "#043b2e", yellow: "#fbc926", cream: "#fff8dc" } } } },
  plugins: [],
} satisfies Config;
