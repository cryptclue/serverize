export default function AngledBanner({ children }) {
  return (
    <div className="py-8 lg:py-10">
      <div className="bg-foreground py-8 px-12">
        <p className="font-heading text-3xl lg:text-5xl text-background text-center leading-tight">
          {children}
        </p>
      </div>
    </div>
  );
}