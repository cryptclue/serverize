export default function TerminalQuote({ children }) {
  return (
    <blockquote className="my-6 pl-6 border-l-2 border-foreground font-mono text-sm leading-relaxed text-foreground/80">
      {children}
    </blockquote>
  );
}