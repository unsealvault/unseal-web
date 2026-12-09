'use client';

import { useEffect, useState } from 'react';
import {
  PublicLetter,
  mapLetterToPublicItem,
  PublicLetterItem,
} from './_components/types';
import PublicLettersHeader from './_components/PublicLettersHeader';
import PublicLettersControls from './_components/PublicLettersControls';
import PublicLettersEmptyState from './_components/PublicLettersEmptyState';
import PublicLetterPreviewCard from './_components/PublicLetterPreviewCard';
import PublicLetterModal from './_components/PublicLetterModal';
import { usePublicLetters } from '@/hooks/use-letter';

const PublicLettersPage = () => {
  const { letters: publicLetters, isLoading } = usePublicLetters();

  const [letters, setLetters] = useState<PublicLetterItem[]>([]);
  const [isMapping, setIsMapping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Echoes');
  const [selectedLetter, setSelectedLetter] = useState<PublicLetterItem | null>(null);

  useEffect(() => {
    let isMounted = true;

    const syncLetters = async () => {
      const rawList = Array.isArray(publicLetters)
        ? (publicLetters as unknown as PublicLetter[])
        : [];

      if (rawList.length === 0) {
        if (isMounted) {
          setLetters([]);
          setIsMapping(false);
        }
        return;
      }

      setIsMapping(true);
      try {
        const mapped = await Promise.all(
          rawList.map((item, idx) => mapLetterToPublicItem(item, idx))
        );
        if (isMounted) {
          setLetters(mapped);
        }
      } catch (error) {
        console.error('Failed to map public letters:', error);
      } finally {
        if (isMounted) {
          setIsMapping(false);
        }
      }
    };

    syncLetters();

    return () => {
      isMounted = false;
    };
  }, [publicLetters]);

  const filteredLetters = letters.filter((item) => {
    const itemTag = (item.tag || 'Reflections').toLowerCase();
    const matchesCategory =
      activeCategory === 'All Echoes' ||
      itemTag === activeCategory.toLowerCase();

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      (item.excerpt || '').toLowerCase().includes(query) ||
      (item.authorName || '').toLowerCase().includes(query) ||
      (item.archiveNo || '').toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const hasSearchOrFilter =
    searchQuery.trim().length > 0 || activeCategory !== 'All Echoes';

  const showLoader = isLoading || isMapping;

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground transition-colors duration-300 selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-[#991b1b]/5 blur-[120px] dark:bg-red-950/15 sm:h-96 sm:w-96" />
        <div className="absolute right-0 top-1/2 h-64 w-64 rounded-full bg-[#991b1b]/5 blur-[120px] dark:bg-red-950/10" />
      </div>

      <div className="page-container page-pt page-pb relative z-10 flex flex-1 flex-col space-y-10 sm:space-y-12">
        <PublicLettersHeader totalCount={letters.length} />

        <PublicLettersControls
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          filteredCount={filteredLetters.length}
        />

        {showLoader ? (
          <div className="rounded-2xl border border-border/60 bg-card/40 px-6 py-16 text-center text-xs font-mono text-muted-foreground">
            Loading unsealed public capsules...
          </div>
        ) : filteredLetters.length === 0 ? (
          <PublicLettersEmptyState hasSearchOrFilter={hasSearchOrFilter} />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {filteredLetters.map((item) => (
              <PublicLetterPreviewCard
                key={item.id}
                letter={item}
                onSelect={setSelectedLetter}
              />
            ))}
          </div>
        )}
      </div>

      <PublicLetterModal
        letter={selectedLetter}
        onClose={() => setSelectedLetter(null)}
      />
    </div>
  );
};

export default PublicLettersPage;