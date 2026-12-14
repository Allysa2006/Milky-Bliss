const branch = process.env.VERCEL_GIT_COMMIT_REF;

if (branch === "main") {
  console.log("Production branch detected. Continue deployment.");
  process.exit(1);
}

console.log("Not the main branch. Skip deployment.");
process.exit(0);
