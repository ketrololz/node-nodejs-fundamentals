import { dirname, join, extname } from "path";
import { fileURLToPath } from "url";
import { readdir, readFile, writeFile } from "fs/promises";

const merge = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);

  const workspacePath = join(__dirname, "..", "..", "workspace");
  const partsPath = join(workspacePath, "parts");

  const argIndex = process.argv.indexOf("--files");
  const fileList = argIndex !== -1 ? process.argv.slice(argIndex + 1) : [];

  let files;

  try {
    files = await readdir(partsPath, {
      withFileTypes: true,
      recursive: true,
    });
  } catch (e) {
    throw new Error("FS operation failed");
  }

  const filesWithoutDirs = files.filter((file) => file.isFile());
  let filteredFiles;

  if (fileList.length > 0) {
    const fileNames = new Set(
      fileList.map((file) => (file.endsWith(".txt") ? file : `${file}.txt`)),
    );

    filteredFiles = filesWithoutDirs.filter((file) => fileNames.has(file.name));

    if (filteredFiles.length < fileNames.size) {
      throw new Error("FS operation failed");
    }
  } else {
    filteredFiles = filesWithoutDirs
      .filter((file) => extname(file.name) === ".txt")
      .sort((a, b) =>
        a.name.localeCompare(b.name, undefined, {
          numeric: true,
          sensitivity: "base",
        }),
      );

    if (filteredFiles.length === 0) {
      throw new Error("FS operation failed");
    }
  }

  const parts = [];

  for (const file of filteredFiles) {
    const content = await readFile(join(file.parentPath, file.name), "utf-8");
    parts.push(content);
  }

  const mergedPath = join(workspacePath, "merged.txt");

  await writeFile(mergedPath, parts.join(""));

  console.log(
    "Merged files:",
    filteredFiles.map((file) => file.name),
  );
};

await merge();
