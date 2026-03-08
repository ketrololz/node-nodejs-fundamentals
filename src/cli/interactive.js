import readline from "readline";
import process from "process";

const interactive = () => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.setPrompt("> ");
  rl.prompt();

  const commands = {
    uptime: () => console.log(process.uptime().toFixed(2).concat("s")),
    cwd: () => console.log(process.cwd()),
    date: () => console.log(new Date().toISOString()),
    exit: () => rl.close(),
  };

  rl.on("line", (input) => {
    const command = input.trim().toLowerCase();

    if (commands[command]) {
      const result = commands[command]();
    } else {
      console.log("Unknown command");
    }

    rl.prompt();
  });

  rl.on("close", () => {
    console.log("Goodbye!");
    process.exit(0);
  });

  rl.on("SIGINT", () => {
    console.log("Goodbye!");
    process.exit(0);
  });
};

interactive();
