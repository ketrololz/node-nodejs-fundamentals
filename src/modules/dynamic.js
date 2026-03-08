const dynamic = async () => {
  const args = process.argv[2];
  const path = `./plugins/${args}.js`;

  try {
    const module = await import(path);
    console.log(module.run());
  } catch (e) {
    console.log("Plugin not found");
  }
};

await dynamic();
