'use client';

import { useEffect, useMemo, useState, useCallback } from 'react';
import { cacheTools } from '@/lib/toolsCache';
import ToolCard from './ToolCard';
import AdBanner from './AdBanner';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import { useSearch } from '@/context/SearchContext';

function normalizeKey(raw) {
  return (raw || '').replace(/^#/, '').trim().toLowerCase();
}

function extractValues(tool, groupKey) {
  const values = [];
  if (groupKey === 'mainCategory') {
    if (tool.tag) values.push(tool.tag);
  } else if (groupKey === 'subCategory') {
    if (Array.isArray(tool.subCategories)) values.push(...tool.subCategories);
  } else if (groupKey === 'pricing') {
    if (tool.pricing) values.push(tool.pricing);
    else if (tool.badge) values.push(tool.badge);
  } else if (groupKey === 'platform') {
    if (Array.isArray(tool.platform)) values.push(...tool.platform);
    else if (typeof tool.platform === 'string' && tool.platform.trim()) values.push(tool.platform);
  } else if (groupKey === 'account') {
    if (tool.accountRequirement) values.push(tool.accountRequirement);
  }
  return values.filter((v) => typeof v === 'string' && v.trim());
}

const FILTER_GROUP_DEFS = [
  { key: 'mainCategory', label: 'Main Category' },
  { key: 'subCategory', label: 'Sub Category' },
  { key: 'pricing', label: 'Pricing' },
  { key: 'platform', label: 'Platform' },
  { key: 'account', label: 'Account' },
];

export default function ToolsGrid({
  initialTools,
  initialUpcoming,
  badge,
  title,
  subtitle,
  showCategoryFilter = false,
}) {
  const { searchQuery, setSearchQuery } = useSearch();
  const [appliedFilters, setAppliedFilters] = useState({});

  // Cache tools in sessionStorage on first render
  useEffect(() => {
    cacheTools(initialTools, initialUpcoming);
  }, [initialTools, initialUpcoming]);

  // Build dynamic filter groups with deduplicated options & counts from real Sanity tools
  const filterGroups = useMemo(() => {
    const allItems = [...(initialTools || []), ...(initialUpcoming || [])];

    return FILTER_GROUP_DEFS.map((def) => {
      const map = new Map();
      for (const tool of allItems) {
        const seenInTool = new Set();
        for (const raw of extractValues(tool, def.key)) {
          const cleanLabel = raw.replace(/^#/, '').trim();
          if (!cleanLabel) continue;
          const key = cleanLabel.toLowerCase();
          if (seenInTool.has(key)) continue;
          seenInTool.add(key);

          if (map.has(key)) {
            map.get(key).count += 1;
          } else {
            map.set(key, { key, label: cleanLabel, count: 1 });
          }
        }
      }
      const options = Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label));
      return { ...def, options };
    }).filter((g) => g.options.length > 0);
  }, [initialTools, initialUpcoming]);

  const totalToolCount = (initialTools?.length || 0) + (initialUpcoming?.length || 0);

  const matchesFilters = useCallback(
    (tool) => {
      if (!showCategoryFilter) return true;
      for (const [groupKey, selectedKeys] of Object.entries(appliedFilters)) {
        if (!Array.isArray(selectedKeys) || selectedKeys.length === 0) continue;
        const toolKeys = new Set(extractValues(tool, groupKey).map(normalizeKey));
        // OR within same group; AND across different groups
        const anyMatch = selectedKeys.some((k) => toolKeys.has(k));
        if (!anyMatch) return false;
      }
      return true;
    },
    [appliedFilters, showCategoryFilter]
  );

  const matchesSearch = useCallback(
    (tool, query) => {
      if (!query) return true;
      const subMatch = Array.isArray(tool.subCategories)
        ? tool.subCategories.some((s) => s?.toLowerCase().includes(query))
        : false;
      return (
        tool.title?.toLowerCase().includes(query) ||
        tool.description?.toLowerCase().includes(query) ||
        tool.tag?.toLowerCase().includes(query) ||
        subMatch
      );
    },
    []
  );

  const filteredTools = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return (initialTools || []).filter(
      (tool) => matchesFilters(tool) && matchesSearch(tool, query)
    );
  }, [initialTools, searchQuery, matchesFilters, matchesSearch]);

  const filteredUpcoming = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return (initialUpcoming || []).filter(
      (tool) => matchesFilters(tool) && matchesSearch(tool, query)
    );
  }, [initialUpcoming, searchQuery, matchesFilters, matchesSearch]);

  const activeFilterCount = Object.values(appliedFilters).reduce(
    (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
    0
  );
  const hasActiveFilter =
    showCategoryFilter && (activeFilterCount > 0 || searchQuery.trim().length > 0);
  const matchingCount = filteredTools.length + filteredUpcoming.length;

  const handleToggleQuickFilter = (groupKey, optionKey) => {
    setAppliedFilters((prev) => {
      const current = Array.isArray(prev[groupKey]) ? prev[groupKey] : [];
      const next = current.includes(optionKey)
        ? current.filter((k) => k !== optionKey)
        : [...current, optionKey];
      const updated = { ...prev };
      if (next.length === 0) delete updated[groupKey];
      else updated[groupKey] = next;
      return updated;
    });
  };

  const handleResetFilters = () => {
    setAppliedFilters({});
    setSearchQuery('');
  };

  return (
    <>
      {/* HERO SECTION */}
      <div className="hero">
        {badge && (
          <span className="internal-links-badge" style={{ marginBottom: '14px' }}>
            {badge}
          </span>
        )}
        <h1>
          {title || (
            <>
              Curated Web Tools, Browser Utilities & <span style={{ color: 'var(--primary)' }}>SaaS Apps</span>
            </>
          )}
        </h1>
        <p>
          {subtitle ||
            'Discover hand-picked free browser utilities, open-source web apps, and vetted SaaS & AI tools—clearly organized with pricing, platform, and login details.'}
        </p>

        {showCategoryFilter ? (
          <div className="tools-search-controls">
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <div className="tools-search-row">
              <CategoryFilter
                filterGroups={filterGroups}
                appliedFilters={appliedFilters}
                onApplyFilters={setAppliedFilters}
                onToggleQuickFilter={handleToggleQuickFilter}
              />
            </div>

            {hasActiveFilter && (
              <div className="tools-filter-meta">
                <span>
                  Showing <strong>{matchingCount}</strong> of {totalToolCount}{' '}
                  {totalToolCount === 1 ? 'tool' : 'tools'}
                </span>
                <button
                  type="button"
                  className="tools-filter-reset"
                  onClick={handleResetFilters}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        ) : (
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        )}
      </div>

      {/* TOOLS GRID */}
      <div className="tools-grid">
        {/* Live Tools */}
        {filteredTools.map((tool) => (
          <ToolCard key={tool._id} tool={tool} />
        ))}

        {/* In-Feed Ad — show between live and upcoming */}
        {(filteredTools.length > 0 || filteredUpcoming.length > 0) && (
          <AdBanner position="in-feed" />
        )}

        {/* Upcoming Tools */}
        {filteredUpcoming.map((tool) => (
          <ToolCard key={tool._id} tool={tool} isUpcoming />
        ))}

        {/* Empty State */}
        {matchingCount === 0 && (
          <div className="tools-empty-state">
            <p className="tools-empty-title">No tools match your filter</p>
            <p className="tools-empty-desc">
              Try a different keyword or clear your selected filters.
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                className="tools-empty-reset-btn"
                onClick={handleResetFilters}
              >
                Show All Tools
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
