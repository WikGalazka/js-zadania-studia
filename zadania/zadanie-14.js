const todos = [
  { id: 1, title: "Oddac projekt", done: false, priority: "wysoki" },
  { id: 2, title: "Przeczytac rozdzial", done: true, priority: "sredni" },
  { id: 3, title: "Przygotowac prezentacje", done: false, priority: "wysoki" }
];

function addTodo(todoList, title, priority = "normalny") {
  const nextId = Math.max(...todoList.map(todo => todo.id)) + 1;
  return [...todoList, { id: nextId, title, done: false, priority }];
}

function markAsDone(todoList, id) {
  return todoList.map(todo =>
    todo.id === id ? { ...todo, done: true } : todo
  );
}

function getOpenTodos(todoList) {
  return todoList.filter(todo => !todo.done);
}

function getHighPriorityOpenTodos(todoList) {
  return todoList.filter(todo => !todo.done && todo.priority === "wysoki");
}

const withNewTodo = addTodo(todos, "Powtorzyc JavaScript", "sredni");
const afterDone = markAsDone(withNewTodo, 1);
const openTodos = getOpenTodos(afterDone);

console.log("Oryginalne zadania:", todos);
console.log("Po dodaniu:", withNewTodo);
console.log("Po oznaczeniu zadania jako wykonane:", afterDone);
console.log("Niewykonane zadania:", openTodos);
console.log("Wlasne rozszerzenie - pilne niewykonane:", getHighPriorityOpenTodos(afterDone));
console.log("Komentarz: dzialaja osobne funkcje dla listy todo; rozszerzylem zadania o priorytet; najtrudniejsze bylo pilnowanie niemutowalnosci.");
