import { readFile, mkdir, writeFile, access, stat } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const restore = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  const snapshotPath = path.join(__dirname, "..", "..", "snapshot.json");

  let snapshot;

  try {
    snapshot = await readFile(snapshotPath, "utf-8");
  } catch (e) {
    throw new Error("FS operation failed");
  }

  const structure = JSON.parse(snapshot);

  const workspaceRestoredPath = path.join(
    __dirname,
    "..",
    "..",
    "workspace_restored",
  );

  try {
    await stat(workspaceRestoredPath);
    throw new Error("FS operation failed");
  } catch (e) {
    if (e.code !== "ENOENT") throw new Error("FS operation failed");
  }

  mkdir(workspaceRestoredPath, { recursive: true });

  for (const file of structure.entries) {
    if (file.type === "file") {
      await writeFile(
        path.join(workspaceRestoredPath, file.path),
        file.content,
        "base64",
      );
    } else {
      await mkdir(path.join(workspaceRestoredPath, file.path), {
        recursive: true,
      });
    }
  }
};

await restore();
