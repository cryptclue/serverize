export default function MonoLabel({ children, className = '' }) {
  return (
    <div className={`font-mono text-xs tracking-widest text-accent mb-3 ${className}`}>
      {children}
    </div>
  );
}