import { useEffect, useMemo, useState } from 'react';
import { About } from './components/About';
import { Categories } from './components/Categories';
import { CompareModal } from './components/CompareModal';
import { Contact } from './components/Contact';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ToolDetailModal } from './components/ToolDetailModal';
import { ToolsDirectory } from './components/ToolsDirectory';
import { AI_TOOLS, getCatalogStats } from './data/tools';
import type { AITool, AudienceType, CategoryId, PricingModel, ToolSuggestion } from './types/tool';

const BOOKMARKS_KEY = 'ai_hub_saved_tools';
const SUGGESTIONS_KEY = 'ai_hub_tool_suggestions';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | CategoryId>('All');
  const [selectedPricing, setSelectedPricing] = useState<'All' | PricingModel>('All');
  const [selectedAudience, setSelectedAudience] = useState<'All' | AudienceType>('All');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(BOOKMARKS_KEY, [])
  );
  const [suggestions, setSuggestions] = useState<ToolSuggestion[]>(() =>
    loadFromStorage<ToolSuggestion[]>(SUGGESTIONS_KEY, [])
  );
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [activeTool, setActiveTool] = useState<AITool | null>(null);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  const stats = useMemo(() => getCatalogStats(AI_TOOLS), []);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage quota failures
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SUGGESTIONS_KEY, JSON.stringify(suggestions));
    } catch {
      // ignore storage quota failures
    }
  }, [suggestions]);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleBookmark = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleSelectCategoryAndScroll = (categoryId: CategoryId) => {
    setSelectedCategory(categoryId);
    setShowSavedOnly(false);
    scrollToSection('#tools');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedPricing('All');
    setSelectedAudience('All');
    setShowSavedOnly(false);
  };

  const handleAddSuggestion = (suggestion: ToolSuggestion) => {
    setSuggestions((prev) => [suggestion, ...prev]);
  };

  const comparedTools = useMemo(
    () =>
      compareIds
        .map((id) => AI_TOOLS.find((t) => t.id === id))
        .filter((tool): tool is AITool => Boolean(tool)),
    [compareIds]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onExploreClick={() => scrollToSection('#tools')} />

      <main className="flex-1">
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={() => {
            setShowSavedOnly(false);
            scrollToSection('#tools');
          }}
          onExploreClick={() => scrollToSection('#tools')}
          onLearnMoreClick={() => scrollToSection('#about')}
          onSelectTool={(tool) => setActiveTool(tool)}
          tools={AI_TOOLS}
          stats={stats}
        />

        <About />

        <Categories
          tools={AI_TOOLS}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategoryAndScroll}
        />

        <ToolsDirectory
          tools={AI_TOOLS}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedPricing={selectedPricing}
          onPricingChange={setSelectedPricing}
          selectedAudience={selectedAudience}
          onAudienceChange={setSelectedAudience}
          savedIds={savedIds}
          showSavedOnly={showSavedOnly}
          onShowSavedOnlyChange={setShowSavedOnly}
          compareIds={compareIds}
          onToggleBookmark={handleToggleBookmark}
          onToggleCompare={handleToggleCompare}
          onOpenCompareModal={() => setCompareModalOpen(true)}
          onClearCompare={() => setCompareIds([])}
          onOpenDetails={(tool) => setActiveTool(tool)}
          onResetFilters={handleResetFilters}
        />

        <Features />

        <Contact suggestions={suggestions} onAddSuggestion={handleAddSuggestion} />
      </main>

      <Footer onSelectCategory={handleSelectCategoryAndScroll} />

      <ToolDetailModal
        tool={activeTool}
        isBookmarked={activeTool ? savedIds.includes(activeTool.id) : false}
        isCompared={activeTool ? compareIds.includes(activeTool.id) : false}
        compareDisabled={compareIds.length >= 3}
        onClose={() => setActiveTool(null)}
        onToggleBookmark={handleToggleBookmark}
        onToggleCompare={handleToggleCompare}
      />

      <CompareModal
        isOpen={compareModalOpen}
        tools={comparedTools}
        onClose={() => setCompareModalOpen(false)}
        onRemoveTool={(id) => {
          setCompareIds((prev) => {
            const next = prev.filter((item) => item !== id);
            if (next.length === 0) setCompareModalOpen(false);
            return next;
          });
        }}
      />
    </div>
  );
}
