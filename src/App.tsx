import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { ORIGIN_ARTICLES } from './data/originArticles';
import { AppView, HomePage } from './components/HomePage';
import { LineageExplorer } from './components/LineageExplorer';
import { OriginArticlesView } from './components/OriginArticlesView';
import { OriginArticleReader } from './components/OriginArticleReader';
import { PrimordialSoupLab } from './components/PrimordialSoupLab';
import { AbiogenesisChapter } from './components/AbiogenesisChapter';
import { DeepTimeTimeline } from './components/DeepTimeTimeline';
import { PlantIndex } from './components/PlantIndex';

const STORAGE_SAVED_KEY = 'plantipedia_origins_saved_v1';
const STORAGE_ERAS_KEY = 'plantipedia_origins_eras_v1';
const STORAGE_THEME_KEY = 'plantipedia_origins_theme_v1';

function parseHashRoute(): { view: AppView; articleId: string | null } {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'home') return { view: 'home', articleId: null };
  if (hash === 'tree') return { view: 'tree', articleId: null };
  if (hash === 'articles') return { view: 'articles', articleId: null };
  if (hash === 'lab') return { view: 'lab', articleId: null };
  if (hash === 'timeline') return { view: 'timeline', articleId: null };
  if (hash.startsWith('articles/')) {
    const slugOrId = hash.slice('articles/'.length);
    const match = ORIGIN_ARTICLES.find((a) => a.slug === slugOrId || a.id === slugOrId);
    if (match) return { view: 'article', articleId: match.id };
    return { view: 'articles', articleId: null };
  }
  return { view: 'home', articleId: null };
}

export default function App() {
  const initialRoute = useMemo(() => parseHashRoute(), []);
  const [view, setView] = useState<AppView>(initialRoute.view);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(initialRoute.articleId);
  const [selectedPlantId, setSelectedPlantId] = useState<string>('rose');
  const [focusNodeId, setFocusNodeId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Listen to browser back / forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setView(next.view);
      setActiveArticleId(next.articleId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const [savedPlantIds, setSavedPlantIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_SAVED_KEY);
      if (!raw) return ['rose'];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : ['rose'];
    } catch {
      return ['rose'];
    }
  });

  const [discoveredEras, setDiscoveredEras] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_ERAS_KEY);
      if (!raw) return ['hadean', 'cenozoic'];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : ['hadean', 'cenozoic'];
    } catch {
      return ['hadean', 'cenozoic'];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedPlantIds));
    } catch {
      // ignore
    }
  }, [savedPlantIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ERAS_KEY, JSON.stringify(discoveredEras));
    } catch {
      // ignore
    }
  }, [discoveredEras]);

  const handleToggleSave = useCallback((id: string) => {
    setSavedPlantIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleDiscoverEra = useCallback((era: string) => {
    setDiscoveredEras((prev) => (prev.includes(era) ? prev : [...prev, era]));
  }, []);

  const navigate = useCallback((nextView: AppView, articleId: string | null = null) => {
    setMobileMenuOpen(false);
    setView(nextView);
    setActiveArticleId(articleId);

    if (nextView === 'home') {
      window.location.hash = '#/home';
    } else if (nextView === 'article' && articleId) {
      const found = ORIGIN_ARTICLES.find((a) => a.id === articleId);
      window.location.hash = `#/articles/${found ? found.slug : articleId}`;
    } else {
      window.location.hash = `#/${nextView}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenArticle = useCallback(
    (articleId: string) => {
      navigate('article', articleId);
    },
    [navigate]
  );

  const handleTracePlant = useCallback(
    (plantId: string) => {
      setSelectedPlantId(plantId);
      navigate('tree');
    },
    [navigate]
  );

  const handleJumpToNode = useCallback(
    (nodeId: string) => {
      setFocusNodeId(nodeId);
      navigate('tree');
    },
    [navigate]
  );

  const activeArticle = useMemo(
    () => ORIGIN_ARTICLES.find((a) => a.id === activeArticleId) || ORIGIN_ARTICLES[0],
    [activeArticleId]
  );

  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'tree', label: 'Tree' },
    { id: 'articles', label: 'Articles' },
    { id: 'lab', label: 'Lab' },
    { id: 'timeline', label: 'Timeline' },
  ];

  const isNavActive = (id: AppView) =>
    view === id || (id === 'articles' && view === 'article');

  return (
    <div className="min-h-screen bg-[#F6F7F5] dark:bg-[#091310] text-[#141B17] dark:text-[#E8F0EB] transition-colors duration-200">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#D7DDD8] dark:border-[#223A30] bg-[#F6F7F5]/95 dark:bg-[#091310]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-serif text-xl font-semibold tracking-tight text-[#141B17] dark:text-[#E8F0EB] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Plantipedia Origins
          </button>

          {/* Zone 2: 5 concise single-line links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isNavActive(item.id)
                    ? 'text-[#1B4D3E] dark:text-[#5EC295] underline underline-offset-8 decoration-2'
                    : 'text-[#505C55] dark:text-[#95ADA1] hover:text-[#141B17] dark:hover:text-[#E8F0EB]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Theme toggle + primary action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark green mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark green mode'}
              className="inline-flex items-center justify-center rounded-md border border-[#D7DDD8] dark:border-[#243E34] bg-white dark:bg-[#11221B] p-2 text-[#141B17] dark:text-[#DCE8E1] hover:border-[#1B4D3E] dark:hover:border-[#4FB286] transition-colors cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-[#D6A665]" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => handleTracePlant(selectedPlantId)}
              className="hidden sm:inline-flex rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-4 py-2 text-xs font-medium text-white dark:text-[#081510] hover:bg-[#143A2F] dark:hover:bg-[#62C297] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trace Lineage
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center rounded-md border border-[#D7DDD8] dark:border-[#243E34] bg-white dark:bg-[#11221B] p-2 text-[#141B17] dark:text-[#E8F0EB] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#D7DDD8] dark:border-[#223A30] bg-[#FFFFFF] dark:bg-[#0F1E18] px-6 py-4 flex flex-col gap-1 text-sm font-medium"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`text-left py-2.5 border-b border-[#EDF0EC] dark:border-[#1D3229] ${
                  isNavActive(item.id)
                    ? 'text-[#1B4D3E] dark:text-[#5EC295] font-semibold'
                    : 'text-[#141B17] dark:text-[#E8F0EB]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleTracePlant(selectedPlantId)}
              className="mt-3 rounded-md bg-[#1B4D3E] dark:bg-[#4FB286] px-4 py-2.5 text-center text-xs font-medium text-white dark:text-[#081510]"
            >
              Trace Lineage
            </button>
          </nav>
        )}
      </header>

      <main>
        {view === 'home' && (
          <HomePage
            onNavigate={(next) => navigate(next)}
            onOpenArticle={handleOpenArticle}
            onTracePlant={handleTracePlant}
            savedCount={savedPlantIds.length}
          />
        )}

        {view === 'tree' && (
          <>
            <LineageExplorer
              selectedPlantId={selectedPlantId}
              onSelectPlant={setSelectedPlantId}
              focusNodeId={focusNodeId}
              onClearFocusNode={() => setFocusNodeId(null)}
              savedPlantIds={savedPlantIds}
              onToggleSave={handleToggleSave}
              onDiscoverEra={handleDiscoverEra}
              onOpenArticle={handleOpenArticle}
              isDark={isDark}
            />
            <PlantIndex
              selectedPlantId={selectedPlantId}
              savedPlantIds={savedPlantIds}
              onToggleSave={handleToggleSave}
              onTracePlant={handleTracePlant}
              onOpenArticle={handleOpenArticle}
            />
          </>
        )}

        {view === 'articles' && (
          <OriginArticlesView
            onOpenArticle={handleOpenArticle}
            onTracePlant={handleTracePlant}
            onOpenAbiogenesis={() => {
              navigate('lab');
              window.setTimeout(() => {
                const el = document.getElementById('abiogenesis-guide');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 80);
            }}
          />
        )}

        {view === 'article' && (
          <OriginArticleReader
            article={activeArticle}
            onBack={() => navigate('articles')}
            onOpenArticle={handleOpenArticle}
            onTracePlant={handleTracePlant}
          />
        )}

        {view === 'lab' && (
          <>
            <PrimordialSoupLab />
            <AbiogenesisChapter
              onOpenRosidsArticle={() => handleOpenArticle('rosids')}
              onJumpToSimulator={() => {
                const el = document.getElementById('primordial-lab');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            />
          </>
        )}

        {view === 'timeline' && (
          <DeepTimeTimeline
            discoveredEras={discoveredEras}
            onJumpToNode={handleJumpToNode}
            isDark={isDark}
          />
        )}
      </main>

      {/* Quiet Ecosystem Footer */}
      <footer className="border-t border-[#D7DDD8] dark:border-[#223A30] bg-[#FFFFFF] dark:bg-[#0D1A15]">
        <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-md">
              <p className="font-serif text-lg font-medium text-[#141B17] dark:text-[#E8F0EB]">
                Plantipedia Origins
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#505C55] dark:text-[#95ADA1]">
                The deep-time companion in the Plantipedia ecosystem—evolving from your original
                Abiogenesis website into a home for origin monographs, interactive phylogenetics,
                and prebiotic simulations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#505C55] dark:text-[#95ADA1]">
              <a
                href="https://shahjahankabir22459-ship-it.github.io/abiogenesis/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#141B17] dark:hover:text-[#E8F0EB] transition-colors"
              >
                <span>Original Abiogenesis Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://shahjahankabir22459-ship-it.github.io/plantipedia/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#141B17] dark:hover:text-[#E8F0EB] transition-colors"
              >
                <span>Plantipedia Website</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/shahjahankabir22459-ship-it/plantipedia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#141B17] dark:hover:text-[#E8F0EB] transition-colors"
              >
                <span>GitHub Archive</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E4E8E5] dark:border-[#223A30] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[11px] text-[#6A756E] dark:text-[#7E988C]">
            <span>© {new Date().getFullYear()} Plantipedia Ecosystem · Educational Botanical Reference</span>
            <span>Theme and saved lineages are stored locally in your browser</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
