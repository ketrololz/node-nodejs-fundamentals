import { dirname, join, extname, relative, resolve } from "path";
import { fileURLToPath } from "url";
import { readdir } from "fs/promises";

const findByExt = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);

  const workspacePath = join(__dirname, "..", "..", "workspace");

  const argIndex = process.argv.indexOf("--ext") + 1;
  const extenstion = process.argv[argIndex] || ".txt";

  const formattedExt = extenstion.startsWith(".")
    ? extenstion
    : `.${extenstion}`;

  let files;

  try {
    files = await readdir(workspacePath, {
      withFileTypes: true,
      recursive: true,
    });
  } catch (e) {
    throw new Error("FS operation failed");
  }

  const result = [];

  for (const file of files) {
    const absolutePath = resolve(file.parentPath, file.name);

    const isFile = file.isFile();

    if (isFile) {
      if (extname(file.name) === formattedExt) {
        result.push(relative(workspacePath, absolutePath));
      }
    }
  }

  console.log(
    result
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }),
      )
      .join("\n"),
  );
};

await findByExt();
