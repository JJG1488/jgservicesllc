import { Bricolage_Grotesque, JetBrains_Mono, Ephesis } from "next/font/google";

/* "Device Stack" type system (Direction C, 2026-11):
   Bricolage Grotesque — one variable family for display AND UI.
     Display = wdth 75 / weight 800 (condensed, tight), via `.display`.
     Body    = wdth 100 with optical sizing.
   JetBrains Mono — kickers, chips, metadata, terminal on inner pages + admin.
   Ephesis        — the signature on the e-sign contract ONLY. */

export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  axes: ["opsz", "wdth"],
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const ephesis = Ephesis({
  subsets: ["latin"],
  variable: "--font-ephesis",
  display: "swap",
  weight: "400",
  /* Only /contract uses it: don't preload it on every route. */
  preload: false,
});
