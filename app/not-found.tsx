import type { Metadata } from "next";
import { NotFoundScreen } from "@/components/screens/NotFoundScreen";

/**
 * A server component purely so this route can carry its own title — the
 * markup below it needs `useT` and therefore has to be a client component,
 * and a client component cannot export `metadata`. Without this file the
 * browser tab on a bad address read "KRAMA — Studio Teknologi Digital &
 * Solusi AI", which tells a lost visitor they are on the homepage.
 *
 * No canonical, no Open Graph: this page is never a destination worth
 * sharing, and Next already answers it with a real HTTP 404.
 */
export const metadata: Metadata = {
  title: "404 — Halaman tidak ditemukan | KRAMA",
  description: "Alamat yang Anda buka tidak ada, atau mungkin sudah dipindahkan.",
};

export default function NotFound() {
  return <NotFoundScreen />;
}
