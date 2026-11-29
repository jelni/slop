export function dependencyGraph(tasks) {
  const ids = new Set(tasks.map((task) => task.id));
  const edges = [];
  for (const task of tasks) {
    for (const blockerId of task.blocks || []) {
      if (blockerId !== task.id && ids.has(blockerId)) {
        edges.push({ from: blockerId, to: task.id });
      }
    }
  }
  return {
    nodes: tasks.map((task) => ({
      id: task.id,
      title: task.title,
      done: Boolean(task.done),
      blockedBy: (task.blocks || []).filter(
        (id) => id !== task.id && ids.has(id),
      ),
    })),
    edges,
  };
}

export function findCycle(tasks) {
  const graph = dependencyGraph(tasks);
  const byId = new Map(graph.nodes.map((node) => [node.id, node]));
  const state = new Map();
  const stack = [];
  function visit(id) {
    state.set(id, "visiting");
    stack.push(id);
    for (const blockerId of byId.get(id).blockedBy) {
      const next = state.get(blockerId);
      if (next === "visiting") {
        return stack.slice(stack.indexOf(blockerId)).concat(blockerId);
      }
      if (!next) {
        const cycle = visit(blockerId);
        if (cycle) {
          return cycle;
        }
      }
    }
    stack.pop();
    state.set(id, "done");
    return null;
  }
  for (const node of graph.nodes) {
    if (!state.get(node.id)) {
      const cycle = visit(node.id);
      if (cycle) {
        return cycle;
      }
    }
  }
  return null;
}

export function topoOrder(tasks) {
  const graph = dependencyGraph(tasks);
  const open = graph.nodes.filter((node) => !node.done);
  const indegree = new Map(open.map((node) => [node.id, 0]));
  for (const edge of graph.edges) {
    if (indegree.has(edge.to) && open.some((node) => node.id === edge.from)) {
      indegree.set(edge.to, indegree.get(edge.to) + 1);
    }
  }
  const queue = open
    .filter((node) => indegree.get(node.id) === 0)
    .map((node) => node.id);
  const order = [];
  const remaining = new Set(open.map((node) => node.id));
  while (queue.length) {
    const id = queue.shift();
    order.push(id);
    remaining.delete(id);
    for (const edge of graph.edges) {
      if (edge.from === id && remaining.has(edge.to)) {
        indegree.set(edge.to, indegree.get(edge.to) - 1);
        if (indegree.get(edge.to) === 0) {
          queue.push(edge.to);
        }
      }
    }
  }
  for (const node of open) {
    if (remaining.has(node.id)) {
      order.push(node.id);
    }
  }
  return order;
}

export function suggestBlockers(title, tasks, limit = 3) {
  const words = new Set(
    String(title || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((word) => word.length >= 5),
  );
  if (!words.size) {
    return [];
  }
  return (tasks || [])
    .filter((task) => !task.done)
    .map((task) => {
      const other = String(task.title)
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/);
      const hits = other.filter((word) => words.has(word)).length;
      return { task, hits };
    })
    .filter((entry) => entry.hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, limit)
    .map((entry) => entry.task);
}

export function breakCycles(tasks) {
  let next = (tasks || []).map((task) => ({
    ...task,
    blocks: [...(task.blocks || [])],
  }));
  let guard = 100;
  let cycle = findCycle(next);
  while (cycle && guard-- > 0) {
    const blockerId = cycle[0];
    const dependentId = cycle[cycle.length - 2];
    const task = next.find((entry) => entry.id === dependentId);
    if (task) {
      task.blocks = task.blocks.filter((id) => id !== blockerId);
    }
    cycle = findCycle(next);
  }
  return next;
}

const PRIORITY_RANK = { high: 0, medium: 1, low: 2, none: 3 };

export function nextActionable(tasks, today) {
  const open = (tasks || []).filter(
    (task) => !task.done && !(task.snoozedUntil > today),
  );
  const graph = dependencyGraph(open);
  const blocked = new Set(graph.edges.map((edge) => edge.to));
  return (
    open
      .filter((task) => !blocked.has(task.id))
      .sort(
        (a, b) =>
          (a.due || "9999-99-99").localeCompare(b.due || "9999-99-99") ||
          (PRIORITY_RANK[a.priority || "none"] ?? 3) -
            (PRIORITY_RANK[b.priority || "none"] ?? 3),
      )[0] || null
  );
}

export function renderGraph(tasks) {
  const graph = dependencyGraph(tasks);
  const byId = new Map(graph.nodes.map((node) => [node.id, node]));
  const open = graph.nodes.filter((node) => !node.done);
  const lines = [
    open.length +
      " open task(s), " +
      graph.edges.length +
      " dependency edge(s)",
  ];
  const cycle = findCycle(tasks);
  if (cycle) {
    lines.push(
      "⚠ cycle detected: " +
        cycle.map((id) => byId.get(id)?.title || id).join(" → "),
    );
  }
  for (const node of open) {
    if (!node.blockedBy.length) {
      continue;
    }
    const blockers = node.blockedBy
      .map(
        (id) =>
          (byId.get(id)?.done ? "✓ " : "○ ") + (byId.get(id)?.title || id),
      )
      .join(", ");
    lines.push(node.title + "  ←  blocked by: " + blockers);
  }
  if (!graph.edges.length) {
    lines.push("No dependencies — everything can ship in any order.");
  }
  return lines.join("\n");
}
