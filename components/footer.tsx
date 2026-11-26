import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line py-8 text-center text-sm text-muted">
      © {new Date().getFullYear()} {profile.name}. Built with Next.js, Tailwind CSS, HeroUI, shadcn/ui, Material UI, Swiper and Chart.js.
    </footer>
  );
}
