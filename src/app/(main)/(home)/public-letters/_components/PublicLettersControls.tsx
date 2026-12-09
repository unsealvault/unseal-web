import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { PUBLIC_LETTER_CATEGORIES } from './types';

interface PublicLettersControlsProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  filteredCount: number;
}

const PublicLettersControls = ({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  filteredCount,
}: PublicLettersControlsProps) => {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search archive by keyword, author, or ARC ID..."
            className="h-10 rounded-xl border-border/80 bg-card/60 pl-10 text-xs text-foreground backdrop-blur-md transition-colors hover:border-border focus-visible:ring-1 focus-visible:ring-[#991b1b] sm:h-11"
          />
        </div>

        <span className="self-end text-[10px] font-mono text-muted-foreground sm:self-center sm:text-xs">
          Showing{' '}
          <span className="font-semibold text-foreground">{filteredCount}</span>{' '}
          capsules
        </span>
      </div>

      <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 scrollbar-none">
        {PUBLIC_LETTER_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] font-mono tracking-wider transition-all duration-200 sm:px-4 sm:py-2 sm:text-xs ${
                isActive
                  ? 'bg-[#991b1b] font-medium text-white shadow-md shadow-[#991b1b]/20'
                  : 'border border-border/70 bg-card/70 text-muted-foreground hover:border-border hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PublicLettersControls;