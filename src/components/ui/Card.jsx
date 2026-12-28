export default function Card({ number, title, children, footer, revealFooter = false, overlayFooter = false, className = '' }) {
  return (
    <div className={`group border border-border p-6 transition-colors hover:bg-muted/20 ${overlayFooter ? 'relative overflow-hidden' : ''} ${className}`}>
      {number && (
        <div className="font-mono text-2xl text-accent/50 mb-4">{number}</div>
      )}
      <div>
        {title && (
          <h3 className="font-mono text-xs tracking-wider text-foreground mb-3">
            {title}
          </h3>
        )}
        {children && (
          <div className="font-mono text-sm leading-relaxed text-foreground/70">
            {children}
          </div>
        )}
        {footer && !overlayFooter && (
          <div
            className={`font-mono text-sm text-foreground whitespace-nowrap overflow-hidden text-ellipsis transition-all duration-300 ${
              revealFooter
                ? 'max-h-0 opacity-0 mt-0 pt-0 border-t-0 group-hover:max-h-12 group-hover:opacity-100 group-hover:mt-4 group-hover:pt-4 group-hover:border-t group-hover:border-border'
                : 'mt-4 pt-4 border-t border-border'
            }`}
          >
            {footer}
          </div>
        )}
        {footer && overlayFooter && (
          <div className="absolute inset-0 flex items-center justify-center bg-card opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-6">
            <p className="font-mono text-sm text-foreground text-center">{footer}</p>
          </div>
        )}
      </div>
    </div>
  );
}