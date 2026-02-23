/* eslint-disable @typescript-eslint/no-unused-vars */
// Написать функции loadTodos, которая принимает массив todo и возвращает массив id, если же запрос упал, тогда возвращает null

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

async function loadTodo(num: number): Promise<Todo | null> {
  try {
    const data = await fetch(`https://jsonplaceholder.typicode.com/todos/${num}`);

    if (data.ok) {
      const result: Todo = await data.json();
      return result;
    }

    return null;
  } catch (error) {
    return null;
  }
}

async function loadTodos(ids: number[]): Promise<(number | null)[] | null> {
  try {
    const todos = await Promise.all(ids.map((id) => loadTodo(id)));

    return todos.map((todo) => todo?.id ?? null);
  } catch (error) {
    return null;
  }
}

loadTodos([1, 2, 3]).then((result) => console.log(result)); // [1, 2, 3] или [1, null, 3]
