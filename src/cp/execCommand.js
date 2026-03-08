import { spawn } from "child_process";

const execCommand = () => {
  const cmd = process.argv.slice(2);

  if (!cmd) {
    console.log("No command provided");
    return;
  }

  const command = cmd[0];
  const args = cmd.slice(1);

  const childProcess = spawn(command, args, {
    stdio: "inherit",
    env: process.env,
    shell: true,
  });

  childProcess.on("exit", (code) => {
    process.exit(code);
  });

  childProcess.on("error", (err) => {
    console.error("Failed to start command:", err.message);
    process.exit(1);
  });
};

execCommand();
