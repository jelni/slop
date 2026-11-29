export const STAMPS = ["🎉", "🐬", "⚡", "🫧", "🦑", "🌊", "✨", "🚨"];

export function randomStamp(rand = Math.random) {
  return STAMPS[Math.floor(rand() * STAMPS.length)];
}

export function messageKey(message) {
  return [message.at || "", message.from || "", message.text || ""].join("|");
}

export function mergeMessages(local, remote, cap = 50) {
  const seen = new Set(local.map(messageKey));
  const merged = [...local];
  for (const message of remote) {
    const key = messageKey(message);
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(message);
    }
  }
  return merged.slice(-cap);
}

export function makePoll(question, options, author = "anon") {
  return {
    from: author,
    text: "📊 " + question,
    day: "",
    poll: { question, options, votes: {} },
  };
}

export function castVote(message, voter, option) {
  if (!message.poll || !message.poll.options.includes(option)) {
    return message;
  }
  const votes = { ...message.poll.votes, [voter]: option };
  return { ...message, poll: { ...message.poll, votes } };
}

export function tallyVotes(message) {
  const tally = {};
  for (const option of message.poll?.options || []) {
    tally[option] = 0;
  }
  for (const option of Object.values(message.poll?.votes || {})) {
    if (option in tally) {
      tally[option]++;
    }
  }
  return tally;
}

export function encodeSnapshot(payload) {
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = "";
  for (let index = 0; index < bytes.length; index++) {
    binary += String.fromCharCode(bytes[index]);
  }
  return btoa(binary);
}

export function decodeSnapshot(code) {
  const binary = atob(code);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}
