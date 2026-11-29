export const TEMPLATE_LIMIT = 20;
export const TEMPLATE_ITEM_LIMIT = 50;

export function normalizeTemplateName(name) {
  return String(name || "")
    .trim()
    .slice(0, 40);
}

export function listTemplates(templates) {
  return Object.entries(templates || {})
    .map(([name, tpl]) => ({
      name,
      items: Array.isArray(tpl.items) ? tpl.items : [],
      recurring: Boolean(tpl.recurring),
      lastSpawned: tpl.lastSpawned || "",
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function saveTemplate(templates, name, items, recurring = false) {
  const clean = normalizeTemplateName(name);
  const cleanItems = (Array.isArray(items) ? items : [])
    .map((item) => String(item).trim())
    .filter(Boolean)
    .slice(0, TEMPLATE_ITEM_LIMIT);
  if (!clean || !cleanItems.length) {
    return { templates: templates || {}, saved: false };
  }
  const next = { ...(templates || {}) };
  next[clean] = {
    items: cleanItems,
    recurring: Boolean(recurring),
    lastSpawned: next[clean]?.lastSpawned || "",
  };
  const keys = Object.keys(next);
  if (keys.length > TEMPLATE_LIMIT) {
    delete next[keys[0]];
  }
  return { templates: next, saved: true };
}

export function deleteTemplate(templates, name) {
  const next = { ...(templates || {}) };
  delete next[normalizeTemplateName(name)];
  return next;
}

export function setRecurring(templates, name, recurring) {
  const clean = normalizeTemplateName(name);
  if (!templates || !templates[clean]) {
    return templates || {};
  }
  return {
    ...templates,
    [clean]: { ...templates[clean], recurring: Boolean(recurring) },
  };
}

export function recurringDue(templates, today) {
  const toSpawn = [];
  const next = {};
  for (const [name, tpl] of Object.entries(templates || {})) {
    if (
      tpl.recurring &&
      tpl.lastSpawned !== today &&
      Array.isArray(tpl.items) &&
      tpl.items.length
    ) {
      toSpawn.push({ name, items: tpl.items });
      next[name] = { ...tpl, lastSpawned: today };
    } else {
      next[name] = tpl;
    }
  }
  return { toSpawn, templates: next };
}
