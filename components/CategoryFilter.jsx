'use client';

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

export function formatFilterLabel(raw) {
  const clean = (raw || '').replace(/^#/, '').trim();
  if (!clean) return raw || '';
  return clean
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2');
}

export default function CategoryFilter({
  filterGroups = [],
  appliedFilters = {},
  onApplyFilters,
  onToggleQuickFilter,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeGroupKey, setActiveGroupKey] = useState(filterGroups[0]?.key || 'mainCategory');
  const [draftFilters, setDraftFilters] = useState({});
  const [optionSearch, setOptionSearch] = useState('');
  const searchInputRef = useRef(null);
  const chipsScrollRef = useRef(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, didDrag: false });
  const [isDraggingChips, setIsDraggingChips] = useState(false);

  // Convert vertical mouse wheel into horizontal scroll on the chip strip when it overflows
  useEffect(() => {
    const el = chipsScrollRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      if (el.scrollWidth <= el.clientWidth) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [filterGroups, appliedFilters]);

  const handleChipsMouseDown = (e) => {
    const el = chipsScrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      didDrag: false,
    };
    setIsDraggingChips(true);
  };

  const handleChipsMouseMove = (e) => {
    const state = dragStateRef.current;
    const el = chipsScrollRef.current;
    if (!state.isDown || !el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - state.startX;
    if (Math.abs(walk) > 5) {
      state.didDrag = true;
    }
    if (state.didDrag) {
      e.preventDefault();
      el.scrollLeft = state.scrollLeft - walk;
    }
  };

  const handleChipsMouseEnd = () => {
    if (!dragStateRef.current.isDown) return;
    dragStateRef.current.isDown = false;
    setIsDraggingChips(false);
    // Reset didDrag right after the click event fires
    setTimeout(() => {
      dragStateRef.current.didDrag = false;
    }, 0);
  };

  const handleChipClick = (groupKey, optionKey) => {
    if (dragStateRef.current.didDrag) return;
    onToggleQuickFilter(groupKey, optionKey);
  };

  // Count total active applied filter selections
  const totalApplied = useMemo(
    () =>
      Object.values(appliedFilters).reduce(
        (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
        0
      ),
    [appliedFilters]
  );

  // Count total draft filter selections
  const totalDraft = useMemo(
    () =>
      Object.values(draftFilters).reduce(
        (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
        0
      ),
    [draftFilters]
  );

  // Ensure activeGroupKey always points to an available group
  useEffect(() => {
    if (filterGroups.length > 0 && !filterGroups.some((g) => g.key === activeGroupKey)) {
      setActiveGroupKey(filterGroups[0].key);
    }
  }, [filterGroups, activeGroupKey]);

  // Open modal with a fresh copy of applied filters
  const handleOpen = useCallback(() => {
    const cloned = {};
    for (const [k, v] of Object.entries(appliedFilters)) {
      if (Array.isArray(v) && v.length > 0) cloned[k] = [...v];
    }
    setDraftFilters(cloned);
    setOptionSearch('');
    setIsOpen(true);
  }, [appliedFilters]);

  // Open automatically when navigated via "Explore All Categories" (?openFilters=1 or custom event)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    if (params.get('openFilters') === '1') {
      handleOpen();
      params.delete('openFilters');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }

    const onOpenEvent = () => handleOpen();
    window.addEventListener('toolsofsaas:open-filters', onOpenEvent);
    return () => window.removeEventListener('toolsofsaas:open-filters', onOpenEvent);
  }, [handleOpen]);

  // Lock body scroll & close on Escape while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Clear option search when switching tabs
  useEffect(() => {
    setOptionSearch('');
  }, [activeGroupKey]);

  const activeGroup = useMemo(
    () => filterGroups.find((g) => g.key === activeGroupKey) || filterGroups[0],
    [filterGroups, activeGroupKey]
  );

  const visibleOptions = useMemo(() => {
    if (!activeGroup) return [];
    const q = optionSearch.trim().toLowerCase();
    if (!q) return activeGroup.options;
    return activeGroup.options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        formatFilterLabel(opt.label).toLowerCase().includes(q)
    );
  }, [activeGroup, optionSearch]);

  const toggleDraftOption = (groupKey, optionKey) => {
    setDraftFilters((prev) => {
      const current = Array.isArray(prev[groupKey]) ? prev[groupKey] : [];
      const exists = current.includes(optionKey);
      const next = exists
        ? current.filter((k) => k !== optionKey)
        : [...current, optionKey];
      const updated = { ...prev };
      if (next.length === 0) {
        delete updated[groupKey];
      } else {
        updated[groupKey] = next;
      }
      return updated;
    });
  };

  const handleClearDraft = () => {
    setDraftFilters({});
  };

  const handleApply = () => {
    onApplyFilters(draftFilters);
    setIsOpen(false);
  };

  // Build selected chips (shown first, highlighted purple) + unselected quick chips (desktop row)
  const { activeChips, unselectedChips } = useMemo(() => {
    const active = [];
    const unselected = [];
    const seenLabels = new Set();

    // Active chips from all groups first
    for (const group of filterGroups) {
      const selected = appliedFilters[group.key] || [];
      for (const optKey of selected) {
        const opt = group.options.find((o) => o.key === optKey);
        if (opt) {
          const label = formatFilterLabel(opt.label);
          seenLabels.add(label.toLowerCase());
          active.push({
            groupKey: group.key,
            groupLabel: group.label,
            optionKey: optKey,
            label,
            isActive: true,
          });
        }
      }
    }

    // Show up to 5 quick unselected chips initially; all selected chips stay first & row scrolls if overflowing
    const maxUnselected = Math.max(0, 5 - active.length);
    for (const group of filterGroups) {
      if (unselected.length >= maxUnselected) break;
      const selected = new Set(appliedFilters[group.key] || []);
      for (const opt of group.options) {
        if (unselected.length >= maxUnselected) break;
        if (selected.has(opt.key)) continue;
        const label = formatFilterLabel(opt.label);
        if (seenLabels.has(label.toLowerCase())) continue;
        seenLabels.add(label.toLowerCase());
        unselected.push({
          groupKey: group.key,
          optionKey: opt.key,
          label,
          isActive: false,
        });
      }
    }

    return { activeChips: active, unselectedChips: unselected };
  }, [filterGroups, appliedFilters]);

  return (
    <>
      <div className="filters-trigger-group">
        <button
          type="button"
          className={`filters-pill-btn ${isOpen ? 'open' : ''} ${totalApplied > 0 ? 'has-active' : ''}`}
          onClick={handleOpen}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label="Open category filters"
        >
          <svg
            className="filters-sliders-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
            <circle cx="9" cy="6" r="2.2" fill="var(--bg-main)" />
            <circle cx="15" cy="12" r="2.2" fill="var(--bg-main)" />
            <circle cx="10" cy="18" r="2.2" fill="var(--bg-main)" />
          </svg>
          <span>Filters</span>
          {totalApplied > 0 && (
            <span className="filters-count-badge">{totalApplied}</span>
          )}
          <svg
            className="filters-chevron-icon"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {/* Active chips (all screens) + unselected quick chips (desktop only) */}
        {(activeChips.length > 0 || unselectedChips.length > 0) && (
          <div
            ref={chipsScrollRef}
            className={`filters-active-chips-inline ${isDraggingChips ? 'dragging' : ''}`}
            aria-label="Category filters"
            onMouseDown={handleChipsMouseDown}
            onMouseMove={handleChipsMouseMove}
            onMouseUp={handleChipsMouseEnd}
            onMouseLeave={handleChipsMouseEnd}
          >
            {activeChips.map((chip) => (
              <button
                key={`${chip.groupKey}-${chip.optionKey}`}
                type="button"
                className="filters-quick-chip active"
                onClick={() => handleChipClick(chip.groupKey, chip.optionKey)}
                title={`Remove ${chip.label} (${chip.groupLabel}) filter`}
              >
                <span>{chip.label}</span>
              </button>
            ))}
            {unselectedChips.map((chip) => (
              <button
                key={`${chip.groupKey}-${chip.optionKey}`}
                type="button"
                className="filters-quick-chip unselected"
                onClick={() => handleChipClick(chip.groupKey, chip.optionKey)}
                title={`Filter by ${chip.label}`}
              >
                <span>{chip.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filter Modal Popup (portaled to body for clean blurred backdrop) */}
      {isOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="filter-modal-backdrop"
          onClick={() => setIsOpen(false)}
          role="presentation"
        >
          <div
            className="filter-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="filter-modal-header">
              <h2 id="filter-modal-title" className="filter-modal-title">
                Filter by
              </h2>
              <button
                type="button"
                className="filter-modal-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close filters"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Body: Split Tab Rail + Checkbox Panel */}
            <div className="filter-modal-body">
              <div className="filter-modal-tabs" role="tablist" aria-label="Filter groups">
                {filterGroups.map((group) => {
                  const isActiveTab = activeGroup?.key === group.key;
                  const groupCount = Array.isArray(draftFilters[group.key])
                    ? draftFilters[group.key].length
                    : 0;
                  return (
                    <button
                      key={group.key}
                      type="button"
                      role="tab"
                      aria-selected={isActiveTab}
                      className={`filter-modal-tab ${isActiveTab ? 'active' : ''}`}
                      onClick={() => setActiveGroupKey(group.key)}
                    >
                      <span className="filter-modal-tab-label">{group.label}</span>
                      {groupCount > 0 && (
                        <span className="filter-modal-tab-count">{groupCount}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="filter-modal-panel" role="tabpanel">
                {activeGroup && activeGroup.options.length > 6 && (
                  <div className="filter-modal-search-wrap">
                    <input
                      ref={searchInputRef}
                      type="text"
                      className="filter-modal-search"
                      placeholder={`Search ${activeGroup.label.toLowerCase()}...`}
                      aria-label={`Search ${activeGroup.label}`}
                      value={optionSearch}
                      onChange={(e) => setOptionSearch(e.target.value)}
                    />
                  </div>
                )}

                <div className="filter-modal-options">
                  {visibleOptions.map((opt) => {
                    const checked = Array.isArray(draftFilters[activeGroup.key])
                      ? draftFilters[activeGroup.key].includes(opt.key)
                      : false;
                    return (
                      <label
                        key={opt.key}
                        className={`filter-checkbox-row ${checked ? 'checked' : ''}`}
                      >
                        <input
                          type="checkbox"
                          className="filter-checkbox-native"
                          checked={checked}
                          onChange={() => toggleDraftOption(activeGroup.key, opt.key)}
                        />
                        <span className="filter-checkbox-box" aria-hidden="true">
                          {checked && (
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </span>
                        <span className="filter-checkbox-label">
                          {formatFilterLabel(opt.label)}
                        </span>
                        <span className="filter-checkbox-count">{opt.count}</span>
                      </label>
                    );
                  })}

                  {visibleOptions.length === 0 && (
                    <div className="filter-modal-empty">No matching options</div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="filter-modal-footer">
              <button
                type="button"
                className="filter-modal-clear"
                onClick={handleClearDraft}
                disabled={totalDraft === 0}
              >
                Clear filter
              </button>
              <button
                type="button"
                className="filter-modal-apply"
                onClick={handleApply}
              >
                {totalDraft > 0 ? `Apply filters (${totalDraft})` : 'Apply filters'}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
