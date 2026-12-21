import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { useClient, set, unset } from 'sanity';
import { Autocomplete, Card, Stack, Text, Badge, Flex, Button } from '@sanity/ui';

const CREATE_PREFIX = '__CREATE_OPTION__:';

function slugify(str, maxLength = 48) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLength);
}

/**
 * Factory creating a searchable, creatable Sanity Studio dropdown backed strictly
 * by published documents of `docType`. Keeps the field stored as a plain string.
 */
export function createManagedOptionInput({
  docType,
  docTitle,
  idPrefix,
  toolFields,
  maxLength = 32,
  itemSingular = 'item',
  itemPlural = 'items',
  defaultInputId = 'managed-option-input',
}) {
  const fieldsProjection = toolFields.join(', ');
  const definedFilter = toolFields.map((f) => `defined(${f})`).join(' || ');

  return function ManagedOptionInput(props) {
    const { id, value, onChange, readOnly, elementProps } = props;
    const client = useClient({ apiVersion: '2024-01-01' });

    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [query, setQuery] = useState('');
    const [savedItems, setSavedItems] = useState([]);
    const [usageCounts, setUsageCounts] = useState({});
    const [statusMessage, setStatusMessage] = useState(null);
    const hasLoadedRef = useRef(false);

    const fetchOptions = useCallback(async () => {
      try {
        if (!hasLoadedRef.current) setLoading(true);
        const [optionDocs, toolDocs] = await Promise.all([
          client.fetch(
            `*[_type == $docType && !(_id in path("drafts.**")) && defined(title)]{ _id, title } | order(title asc)`,
            { docType }
          ),
          client.fetch(`*[_type == "tool" && (${definedFilter})]{ ${fieldsProjection} }`),
        ]);

        const uniqueByKey = new Map();
        for (const doc of optionDocs || []) {
          const label = doc.title?.trim();
          if (!label) continue;
          const key = label.toLowerCase();
          if (!uniqueByKey.has(key)) {
            uniqueByKey.set(key, label);
          }
        }
        setSavedItems(Array.from(uniqueByKey.values()));

        const counts = {};
        for (const doc of toolDocs || []) {
          const seenInTool = new Set();
          for (const fieldName of toolFields) {
            const rawVal = doc[fieldName];
            const values = Array.isArray(rawVal) ? rawVal : [rawVal];
            for (const entry of values) {
              const label = typeof entry === 'string' ? entry.trim() : '';
              if (!label) continue;
              const key = label.toLowerCase();
              if (seenInTool.has(key)) continue;
              seenInTool.add(key);
              counts[key] = (counts[key] || 0) + 1;
            }
          }
        }
        setUsageCounts(counts);
        hasLoadedRef.current = true;
      } catch (err) {
        console.error(`Error fetching ${docTitle} documents in Sanity Studio:`, err);
      } finally {
        setLoading(false);
      }
    }, [client]);

    useEffect(() => {
      fetchOptions();
    }, [fetchOptions]);

    const allItems = useMemo(() => {
      return savedItems
        .map((label) => ({
          label,
          count: usageCounts[label.toLowerCase()] || 0,
        }))
        .sort((a, b) => a.label.localeCompare(b.label));
    }, [savedItems, usageCounts]);

    const options = useMemo(() => {
      const baseOptions = allItems.map((item) => ({
        value: item.label,
        label: item.label,
        count: item.count,
        isCreate: false,
      }));

      const trimmed = query.trim();
      const exists =
        trimmed.length > 0 &&
        allItems.some((item) => item.label.toLowerCase() === trimmed.toLowerCase());

      if (trimmed && !exists && trimmed.length <= maxLength) {
        baseOptions.push({
          value: `${CREATE_PREFIX}${trimmed}`,
          label: trimmed,
          count: 0,
          isCreate: true,
        });
      }

      return baseOptions;
    }, [allItems, query]);

    const handleCreateAndSelect = useCallback(
      async (rawLabel) => {
        const label = rawLabel.trim();
        if (!label) return;

        onChange(set(label));
        setQuery('');
        setStatusMessage(null);

        const slug = slugify(label, maxLength);
        if (!slug) return;

        try {
          setCreating(true);
          await client.createIfNotExists({
            _id: `${idPrefix}-${slug}`,
            _type: docType,
            title: label,
            slug: { _type: 'slug', current: slug },
          });
          setSavedItems((prev) =>
            prev.some((b) => b.toLowerCase() === label.toLowerCase()) ? prev : [...prev, label]
          );
          setStatusMessage({
            tone: 'positive',
            text: `Created & saved "${label}" in ${docTitle}.`,
          });
        } catch (err) {
          console.error(`Could not save ${docTitle} document:`, err);
          setStatusMessage({
            tone: 'caution',
            text: `Applied "${label}" to this tool (could not save to ${docTitle}: check Studio permissions).`,
          });
        } finally {
          setCreating(false);
        }
      },
      [client, onChange]
    );

    const handleChange = useCallback(
      (nextVal) => {
        if (!nextVal) {
          onChange(unset());
          setStatusMessage(null);
          return;
        }

        if (nextVal.startsWith(CREATE_PREFIX)) {
          const newLabel = nextVal.slice(CREATE_PREFIX.length);
          handleCreateAndSelect(newLabel);
          return;
        }

        onChange(set(nextVal));
        setQuery('');
        setStatusMessage(null);
      },
      [onChange, handleCreateAndSelect]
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
                + Create {itemSingular} &quot;{option.label}&quot;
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
                : docTitle}
            </Text>
          </Flex>
        </Card>
      );
    }, []);

    const renderValue = useCallback((val) => {
      if (!val || val.startsWith(CREATE_PREFIX)) return '';
      return val;
    }, []);

    const hasValue = typeof value === 'string' && value.trim().length > 0;
    const isCurrentInList =
      hasValue &&
      allItems.some((item) => item.label.toLowerCase() === value.trim().toLowerCase());

    return (
      <Stack space={3}>
        <Autocomplete
          id={id || defaultInputId}
          fontSize={2}
          padding={3}
          radius={2}
          placeholder={
            loading
              ? `Loading ${docTitle}...`
              : allItems.length === 0
                ? `No ${itemPlural} yet — type a name to create one...`
                : `Search, select, or type to create a ${itemSingular}...`
          }
          value={value || ''}
          options={options}
          loading={loading || creating}
          disabled={readOnly}
          openButton
          openOnFocus
          filterOption={filterOption}
          renderOption={renderOption}
          renderValue={renderValue}
          onQueryChange={(q) => setQuery(q || '')}
          onChange={handleChange}
          onFocus={fetchOptions}
          onBlur={elementProps?.onBlur}
        />

        <Card padding={3} radius={2} border tone={statusMessage ? statusMessage.tone : 'transparent'}>
          <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
            <Flex align="center" gap={2} wrap="wrap">
              <Text size={1} weight="semibold">
                Selected:
              </Text>
              {hasValue ? (
                <Badge tone={isCurrentInList ? 'positive' : 'caution'} padding={2} fontSize={1}>
                  {value}
                </Badge>
              ) : (
                <Badge tone="default" padding={2} fontSize={0}>
                  None
                </Badge>
              )}
              <Text size={1} muted>
                {allItems.length === 0
                  ? `(No ${docTitle} documents yet — type a name to create one)`
                  : `(${allItems.length} ${allItems.length === 1 ? itemSingular : itemPlural} in Sanity — manage under ${docTitle})`}
              </Text>
            </Flex>

            {hasValue && !readOnly && (
              <Button
                fontSize={0}
                padding={2}
                mode="ghost"
                tone="critical"
                text="Clear"
                onClick={() => handleChange('')}
              />
            )}
          </Flex>

          {hasValue && !loading && !isCurrentInList && (
            <Flex align="center" justify="space-between" wrap="wrap" gap={2} style={{ marginTop: '8px' }}>
              <Text size={1} muted>
                &quot;{value}&quot; is not currently in {docTitle}.
              </Text>
              {!readOnly && (
                <Button
                  fontSize={0}
                  padding={2}
                  mode="ghost"
                  tone="primary"
                  text={`+ Add "${value}" to ${docTitle}`}
                  disabled={creating}
                  onClick={() => handleCreateAndSelect(value)}
                />
              )}
            </Flex>
          )}

          {statusMessage && (
            <Text size={1} style={{ marginTop: '8px' }}>
              {statusMessage.text}
            </Text>
          )}
        </Card>
      </Stack>
    );
  };
}

/**
 * Factory creating a searchable, creatable multi-select Sanity Studio dropdown
 * backed strictly by published documents of `docType`. Stores values as string[].
 */
export function createManagedMultiOptionInput({
  docType,
  docTitle,
  idPrefix,
  toolFields,
  maxLength = 48,
  itemSingular = 'item',
  itemPlural = 'items',
  defaultInputId = 'managed-multi-option-input',
}) {
  const fieldsProjection = toolFields.join(', ');
  const definedFilter = toolFields.map((f) => `defined(${f})`).join(' || ');

  return function ManagedMultiOptionInput(props) {
    const { id, value, onChange, readOnly, elementProps } = props;
    const client = useClient({ apiVersion: '2024-01-01' });

    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [query, setQuery] = useState('');
    const [savedItems, setSavedItems] = useState([]);
    const [usageCounts, setUsageCounts] = useState({});
    const [statusMessage, setStatusMessage] = useState(null);
    const hasLoadedRef = useRef(false);

    const isLegacyString = typeof value === 'string' && value.trim().length > 0;

    const selectedList = useMemo(() => {
      if (Array.isArray(value)) {
        return value.filter((v) => typeof v === 'string' && v.trim());
      }
      if (isLegacyString) {
        return [value.trim()];
      }
      return [];
    }, [value, isLegacyString]);

    const selectedKeys = useMemo(
      () => new Set(selectedList.map((v) => v.trim().toLowerCase())),
      [selectedList]
    );

    const fetchOptions = useCallback(async () => {
      try {
        if (!hasLoadedRef.current) setLoading(true);
        const [optionDocs, toolDocs] = await Promise.all([
          client.fetch(
            `*[_type == $docType && !(_id in path("drafts.**")) && defined(title)]{ _id, title } | order(title asc)`,
            { docType }
          ),
          client.fetch(`*[_type == "tool" && (${definedFilter})]{ ${fieldsProjection} }`),
        ]);

        const uniqueByKey = new Map();
        for (const doc of optionDocs || []) {
          const label = doc.title?.trim();
          if (!label) continue;
          const key = label.toLowerCase();
          if (!uniqueByKey.has(key)) {
            uniqueByKey.set(key, label);
          }
        }
        setSavedItems(Array.from(uniqueByKey.values()));

        const counts = {};
        for (const doc of toolDocs || []) {
          const seenInTool = new Set();
          for (const fieldName of toolFields) {
            const rawVal = doc[fieldName];
            const values = Array.isArray(rawVal) ? rawVal : [rawVal];
            for (const entry of values) {
              const label = typeof entry === 'string' ? entry.trim() : '';
              if (!label) continue;
              const key = label.toLowerCase();
              if (seenInTool.has(key)) continue;
              seenInTool.add(key);
              counts[key] = (counts[key] || 0) + 1;
            }
          }
        }
        setUsageCounts(counts);
        hasLoadedRef.current = true;
      } catch (err) {
        console.error(`Error fetching ${docTitle} documents in Sanity Studio:`, err);
      } finally {
        setLoading(false);
      }
    }, [client]);

    useEffect(() => {
      fetchOptions();
    }, [fetchOptions]);

    const allItems = useMemo(() => {
      return savedItems
        .map((label) => ({
          label,
          count: usageCounts[label.toLowerCase()] || 0,
        }))
        .sort((a, b) => a.label.localeCompare(b.label));
    }, [savedItems, usageCounts]);

    const options = useMemo(() => {
      const baseOptions = allItems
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
        allItems.some((item) => item.label.toLowerCase() === trimmed.toLowerCase());

      if (trimmed && !existsInAll && trimmed.length <= maxLength) {
        baseOptions.push({
          value: `${CREATE_PREFIX}${trimmed}`,
          label: trimmed,
          count: 0,
          isCreate: true,
        });
      }

      return baseOptions;
    }, [allItems, selectedKeys, query]);

    const addToSelection = useCallback(
      (label) => {
        const clean = label.trim();
        if (!clean) return;
        if (selectedKeys.has(clean.toLowerCase())) {
          if (isLegacyString) onChange(set([...selectedList]));
          return;
        }
        onChange(set([...selectedList, clean]));
      },
      [isLegacyString, onChange, selectedKeys, selectedList]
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

        const slug = slugify(label, maxLength);
        if (!slug) return;

        try {
          setCreating(true);
          await client.createIfNotExists({
            _id: `${idPrefix}-${slug}`,
            _type: docType,
            title: label,
            slug: { _type: 'slug', current: slug },
          });
          setSavedItems((prev) =>
            prev.some((b) => b.toLowerCase() === label.toLowerCase()) ? prev : [...prev, label]
          );
          setStatusMessage({
            tone: 'positive',
            text: `Created & saved "${label}" in ${docTitle}.`,
          });
        } catch (err) {
          console.error(`Could not save ${docTitle} document:`, err);
          setStatusMessage({
            tone: 'caution',
            text: `Added "${label}" to this tool (could not save to ${docTitle}: check Studio permissions).`,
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
                + Create {itemSingular} &quot;{option.label}&quot;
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
                : docTitle}
            </Text>
          </Flex>
        </Card>
      );
    }, []);

    const renderValue = useCallback(() => '', []);

    const missingFromDocs = useMemo(() => {
      if (loading) return [];
      const docKeys = new Set(allItems.map((i) => i.label.toLowerCase()));
      return selectedList.filter((label) => !docKeys.has(label.toLowerCase()));
    }, [allItems, loading, selectedList]);

    return (
      <Stack space={3}>
        <Autocomplete
          id={id || defaultInputId}
          fontSize={2}
          padding={3}
          radius={2}
          placeholder={
            loading
              ? `Loading ${docTitle}...`
              : allItems.length === 0
                ? `No ${itemPlural} yet — type a name to create one...`
                : `Search and add one or more ${itemPlural}...`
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
          onFocus={fetchOptions}
          onBlur={elementProps?.onBlur}
        />

        <Card padding={3} radius={2} border tone={statusMessage ? statusMessage.tone : 'transparent'}>
          <Stack space={3}>
            <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
              <Text size={1} muted>
                {selectedList.length === 0
                  ? `No ${itemPlural} selected`
                  : `${selectedList.length} ${selectedList.length === 1 ? itemSingular : itemPlural} selected`}
                {' · '}
                {allItems.length === 0
                  ? `No ${docTitle} documents yet`
                  : `${allItems.length} in ${docTitle}`}
              </Text>

              <Flex align="center" gap={2}>
                {isLegacyString && !readOnly && (
                  <Button
                    fontSize={0}
                    padding={2}
                    mode="ghost"
                    tone="primary"
                    text="Convert to list"
                    onClick={() => onChange(set([...selectedList]))}
                  />
                )}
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
            </Flex>

            {selectedList.length > 0 && (
              <Flex wrap="wrap" gap={2}>
                {selectedList.map((label) => {
                  const isMissing = missingFromDocs.some(
                    (m) => m.toLowerCase() === label.toLowerCase()
                  );
                  return (
                    <Card
                      key={label}
                      padding={2}
                      radius={2}
                      tone={isMissing ? 'caution' : 'positive'}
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
                  );
                })}
              </Flex>
            )}

            {missingFromDocs.length > 0 && !readOnly && (
              <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
                <Text size={1} muted>
                  &quot;{missingFromDocs[0]}&quot; is not currently in {docTitle}.
                </Text>
                <Button
                  fontSize={0}
                  padding={2}
                  mode="ghost"
                  tone="primary"
                  text={`+ Add "${missingFromDocs[0]}" to ${docTitle}`}
                  disabled={creating}
                  onClick={() => handleCreateAndAdd(missingFromDocs[0])}
                />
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
  };
}
