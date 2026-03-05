import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";

const snapshot = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const rootPath = path.resolve(__dirname, "..", "..");
  const workspacePath = path.resolve(rootPath, "workspace");

  let files;

  try {
    files = await fs.readdir(workspacePath, {
      withFileTypes: true,
      recursive: true,
    });
  } catch (e) {
    throw new Error("FS operation failed");
  }

  const snapshotPath = path.join(rootPath, "snapshot.json");

  const snapshot = {
    rootPath: workspacePath,
    entries: [],
  };

  for (const file of files) {
    const absolutePath = path.resolve(file.parentPath, file.name);
    const isFile = file.isFile();

    const entry = {
      path: path.relative(workspacePath, absolutePath),
      type: file.isFile() ? "file" : "directory",
    };

    if (isFile) {
      const buffer = await fs.readFile(
        path.resolve(workspacePath, absolutePath),
      );

      entry.size = buffer.length;
      entry.content = buffer.toString("base64");
    }

    snapshot.entries.push(entry);
  }

  await fs.writeFile(snapshotPath, JSON.stringify(snapshot, null, 2));
};

await snapshot();
