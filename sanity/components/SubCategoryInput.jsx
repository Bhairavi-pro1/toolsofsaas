import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { useClient, set, unset } from 'sanity';
import { Autocomplete, Card, Stack, Text, Badge, Flex, Button } from '@sanity/ui';

const CREATE_PREFIX = '__CREATE_SUB_CATEGORY__:';
const MAX_LENGTH = 48;

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, MAX_LENGTH);
}

export function SubCategoryInput(props) {
  const { id, value, onChange, readOnly, elementProps } = props;
  const client = useClient({ apiVersion: '2024-01-01' });

  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [query, setQuery] = useState('');
  const [savedCategories, setSavedCategories] = useState([]);
  const [usageCounts, setUsageCounts] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);
  const hasLoadedRef = useRef(false);

  const selectedList = useMemo(
    () => (Array.isArray(value) ? value.filter((v) => typeof v === 'string' && v.trim()) : []),
    [value]
  );

  const selectedKeys = useMemo(
    () => new Set(selectedList.map((v) => v.trim().toLowerCase())),
    [selectedList]
  );

  const fetchCategories = useCallback(async () => {
    try {
      if (!hasLoadedRef.current) setLoading(true);
      const [categoryDocs, toolDocs] = await Promise.all([
        client.fetch(
          `*[_type == "category" && !(_id in path("drafts.**")) && defined(title)]{ _id, title } | order(title asc)`
        ),
        client.fetch(`*[_type == "tool" && (defined(tag) || defined(subCategories))]{ tag, subCategories }`),
      ]);

      const uniqueByKey = new Map();
      for (const doc of categoryDocs || []) {
        const label = doc.title?.trim();
        if (!label) continue;
        const key = label.toLowerCase();
        if (!uniqueByKey.has(key)) {
          uniqueByKey.set(key, label);
        }
      }
      setSavedCategories(Array.from(uniqueByKey.values()));

      const counts = {};
      for (const doc of toolDocs || []) {
        const seenInTool = new Set();
        const values = [
          doc.tag,
          ...(Array.isArray(doc.subCategories) ? doc.subCategories : []),
        ];
        for (const entry of values) {
          const label = typeof entry === 'string' ? entry.trim() : '';
          if (!label) continue;
          const key = label.toLowerCase();
          if (seenInTool.has(key)) continue;
          seenInTool.add(key);
          counts[key] = (counts[key] || 0) + 1;
        }
      }
      setUsageCounts(counts);
      hasLoadedRef.current = true;
    } catch (err) {
      console.error('Error fetching Categories in Sanity Studio:', err);
    } finally {
      setLoading(false);
    }
  }, [client]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const allCategories = useMemo(() => {
    return savedCategories
      .map((label) => ({
        label,
        count: usageCounts[label.toLowerCase()] || 0,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [savedCategories, usageCounts]);

  const options = useMemo(() => {
    // Only show categories that aren't already selected
    const baseOptions = allCategories
      .filter((item) => !selectedKeys.has(item.label.toLowerCase()))
      .map((item) => ({
        value: item.label,
        label: item.label,
        count: item.count,
        isCreate: false,
      }));

    const trimmed = query.trim();
    const existsInAll =
      trimmed.length > 0 &&
      allCategories.some((item) => item.label.toLowerCase() === trimmed.toLowerCase());

    if (trimmed && !existsInAll && trimmed.length <= MAX_LENGTH) {
      baseOptions.push({
        value: `${CREATE_PREFIX}${trimmed}`,
        label: trimmed,
        count: 0,
        isCreate: true,
      });
    }

    return baseOptions;
  }, [allCategories, selectedKeys, query]);

  const addToSelection = useCallback(
    (label) => {
      const clean = label.trim();
      if (!clean) return;
      if (selectedKeys.has(clean.toLowerCase())) return;
      onChange(set([...selectedList, clean]));
    },
    [onChange, selectedKeys, selectedList]
  );

  const removeFromSelection = useCallback(
    (labelToRemove) => {
      const next = selectedList.filter(
        (item) => item.toLowerCase() !== labelToRemove.toLowerCase()
      );
      if (next.length === 0) {
        onChange(unset());
      } else {
        onChange(set(next));
      }
      setStatusMessage(null);
    },
    [onChange, selectedList]
  );

  const handleClearAll = useCallback(() => {
    onChange(unset());
    setStatusMessage(null);
  }, [onChange]);

  const handleCreateAndAdd = useCallback(
    async (rawLabel) => {
      const label = rawLabel.trim();
      if (!label) return;

      addToSelection(label);
      setQuery('');
      setStatusMessage(null);

      const slug = slugify(label);
      if (!slug) return;

      try {
        setCreating(true);
        await client.createIfNotExists({
          _id: `category-${slug}`,
          _type: 'category',
          title: label,
          slug: { _type: 'slug', current: slug },
        });
        setSavedCategories((prev) =>
          prev.some((c) => c.toLowerCase() === label.toLowerCase()) ? prev : [...prev, label]
        );
        setStatusMessage({
          tone: 'positive',
          text: `Created & saved "${label}" in Categories.`,
        });
      } catch (err) {
        console.error('Could not save Category document:', err);
        setStatusMessage({
          tone: 'caution',
          text: `Added "${label}" to this tool (could not save to Categories: check Studio permissions).`,
        });
      } finally {
        setCreating(false);
      }
    },
    [addToSelection, client]
  );

  const handleSelect = useCallback(
    (selectedVal) => {
      if (!selectedVal) return;

      if (selectedVal.startsWith(CREATE_PREFIX)) {
        handleCreateAndAdd(selectedVal.slice(CREATE_PREFIX.length));
        return;
      }

      addToSelection(selectedVal);
      setQuery('');
      setStatusMessage(null);
    },
    [addToSelection, handleCreateAndAdd]
  );

  const filterOption = useCallback((q, option) => {
    if (option.isCreate) return true;
    const normalized = (q || '').trim().toLowerCase();
    if (!normalized) return true;
    return option.label.toLowerCase().includes(normalized);
  }, []);

  const renderOption = useCallback((option) => {
    if (option.isCreate) {
      return (
        <Card as="button" type="button" padding={3} radius={2} tone="primary">
          <Flex align="center" justify="space-between" gap={2}>
            <Text size={1} weight="semibold">
              + Create category &quot;{option.label}&quot;
            </Text>
            <Badge tone="primary" fontSize={0}>
              New
            </Badge>
          </Flex>
        </Card>
      );
    }

    return (
      <Card as="button" type="button" padding={3} radius={2}>
        <Flex align="center" justify="space-between" gap={2}>
          <Badge tone="primary" fontSize={1}>
            {option.label}
          </Badge>
          <Text size={0} muted>
            {option.count > 0
              ? `Used in ${option.count} ${option.count === 1 ? 'tool' : 'tools'}`
              : 'Categories'}
          </Text>
        </Flex>
      </Card>
    );
  }, []);

  // Keep the search input empty after each pick so users can keep adding multiple categories
  const renderValue = useCallback(() => '', []);

  return (
    <Stack space={3}>
      <Autocomplete
        id={id || 'tool-sub-categories-input'}
        fontSize={2}
        padding={3}
        radius={2}
        placeholder={
          loading
            ? 'Loading Categories...'
            : allCategories.length === 0
              ? 'No categories yet — type a name to create one...'
              : 'Search and add one or more categories...'
        }
        value=""
        options={options}
        loading={loading || creating}
        disabled={readOnly}
        openButton
        openOnFocus
        filterOption={filterOption}
        renderOption={renderOption}
        renderValue={renderValue}
        onQueryChange={(q) => setQuery(q || '')}
        onSelect={handleSelect}
        onFocus={fetchCategories}
        onBlur={elementProps?.onBlur}
      />

      <Card padding={3} radius={2} border tone={statusMessage ? statusMessage.tone : 'transparent'}>
        <Stack space={3}>
          <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
            <Text size={1} muted>
              {selectedList.length === 0
                ? 'No sub categories selected'
                : `${selectedList.length} ${selectedList.length === 1 ? 'category' : 'categories'} selected`}
              {' · '}
              {allCategories.length === 0
                ? 'No Categories documents yet'
                : `${allCategories.length} in Categories`}
            </Text>

            {selectedList.length > 0 && !readOnly && (
              <Button
                fontSize={0}
                padding={2}
                mode="ghost"
                tone="critical"
                text="Clear all"
                onClick={handleClearAll}
              />
            )}
          </Flex>

          {selectedList.length > 0 && (
            <Flex wrap="wrap" gap={2}>
              {selectedList.map((label) => (
                <Card
                  key={label}
                  padding={2}
                  radius={2}
                  tone="positive"
                  border
                >
                  <Flex align="center" gap={2}>
                    <Text size={1} weight="semibold">
                      {label}
                    </Text>
                    {!readOnly && (
                      <Button
                        fontSize={0}
                        padding={1}
                        mode="bleed"
                        tone="critical"
                        text="×"
                        aria-label={`Remove ${label}`}
                        onClick={() => removeFromSelection(label)}
                      />
                    )}
                  </Flex>
                </Card>
              ))}
            </Flex>
          )}

          {statusMessage && (
            <Text size={1}>
              {statusMessage.text}
            </Text>
          )}
        </Stack>
      </Card>
    </Stack>
  );
}
