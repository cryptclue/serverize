export default function CardGrid({ children, cols = 3 }) {
  const colMap = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-2 lg:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-4',
  };
  return (
    <div className={`grid grid-cols-1 ${colMap[cols] || colMap[3]} gap-4`}>
      {children}
    </div>
  );
}