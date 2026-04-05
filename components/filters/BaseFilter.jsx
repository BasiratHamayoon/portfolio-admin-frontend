export function BaseFilter({ children }) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 mb-6 bg-card p-4 rounded-xl border border-border/50 shadow-sm items-center justify-between">
        {children}
      </div>
    );
  }