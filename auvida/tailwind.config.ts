import type { Config } from "tailwindcss";
// As cores vêm da identidade visual da Auvida (veja src/config/site.ts).
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: {
    terracota: "#C8553D", ambar: "#F2A541", creme: "#FFF6EC", marrom: "#3B2A24", salvia: "#6B8F71", noite: "#2B1E1A",
  }, fontFamily: { serif: ["var(--font-fraunces)", "Georgia", "serif"], sans: ["var(--font-nunito)", "system-ui", "sans-serif"] } } },
  plugins: [],
};
export default config;
