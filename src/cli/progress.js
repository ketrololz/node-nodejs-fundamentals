import process from "process";

const progress = () => {
  const durationArgIndex = process.argv.indexOf("--duration");
  const duration = parseInt(process.argv[durationArgIndex + 1]) || 5000;

  const intervalArgIndex = process.argv.indexOf("--interval");
  const interval = parseInt(process.argv[intervalArgIndex + 1]) || 100;

  const lengthArgIndex = process.argv.indexOf("--length");
  const length = parseInt(process.argv[lengthArgIndex + 1]) || 30;

  const colorArgIndex = process.argv.indexOf("--color");
  const color = hexToAnsi(process.argv[colorArgIndex + 1]?.trim()) || "";

  let loadingProgress = 0;

  const loaderLine = " ".repeat(length);

  const element = `${color}█`;

  process.stdout.write(`[${loaderLine}] ${0}%`);

  let intervalId = setInterval(() => {
    loadingProgress++;

    const percentage = Math.min(
      Math.floor((loadingProgress / (duration / interval)) * 100),
      100,
    );

    const filled = Math.floor(loaderLine.length * (percentage / 100));
    const loader = element.repeat(filled) + " ".repeat(length - filled);

    process.stdout.write(`\r[${color}${loader}\x1b[0m] ${percentage}%`);

    if (process.uptime() >= duration / 1000) {
      console.log("\nDone!");
      process.exit(0);
    }
  }, interval);

  function hexToAnsi(string) {
    const hex = string.startsWith("#") ? string.slice(1) : string;

    if (!/^#[0-9A-Fa-f]{6}$/.test("#" + hex)) return "";

    const rgb = hex.match(/\w\w/g)?.map((x) => parseInt(x, 16));

    return `\x1b[38;2;${rgb[0]};${rgb[1]};${rgb[2]}m`;
  }
};

progress();
