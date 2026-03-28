const Footer = () => {
  return (
    <footer className="py-8 px-6 md:px-12 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-sm text-muted-foreground font-light">
          © {new Date().getFullYear()} S. Harsha Vardhan Reddy
        </span>
        <span className="text-sm text-muted-foreground font-light font-display italic">
          Built with passion
        </span>
      </div>
    </footer>
  );
};

export default Footer;
