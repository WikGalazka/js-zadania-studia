const tasks = Array.from({ length: 15 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return `./zadania/zadanie-${number}.js`;
});

for (const task of tasks) {
  console.log(`\n===== ${task} =====`);
  await import(task);
}
