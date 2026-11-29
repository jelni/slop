export function validateWebhookUrl(url) {
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== "https:") {
      return { ok: false, reason: "Webhooks must use https://" };
    }
    if (parsed.username || parsed.password) {
      return { ok: false, reason: "Credentials in the URL are not allowed" };
    }
    return { ok: true, url: parsed.toString() };
  } catch {
    return { ok: false, reason: "Not a valid URL" };
  }
}

export function buildWebhookPayload(
  event,
  task,
  at = new Date().toISOString(),
) {
  return {
    event,
    at,
    task: {
      id: task.id,
      title: task.title,
      done: Boolean(task.done),
      category: task.category || null,
      due: task.due || null,
      priority: task.priority || "none",
      tags: task.tags || [],
    },
  };
}
