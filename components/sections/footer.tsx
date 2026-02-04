export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-white/60 py-6 text-center text-sm text-muted-foreground dark:bg-slate-950/80">
      <div className="container">
        © {new Date().getFullYear()} Muhammad Abid Ijaz. All rights reserved.
      </div>
    </footer>
  )
}
