export function parseM3U(data) {
  const lines = data.split("\n");
  const channels = [];
  let current = null;

  lines.forEach(line => {
    if (line.startsWith("#EXTINF")) {
      const name = line.split(",")[1];
      current = { name };
    } else if (line.startsWith("http")) {
      current.url = line;
      channels.push(current);
      current = null;
    }
  });

  return channels;
}
