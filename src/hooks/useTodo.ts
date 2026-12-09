import { useEffect, useState, type SubmitEvent } from "react";

export interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

async function getTodos(): Promise<Todo[]> {
    const response = await fetch("http://localhost:3000/todos");
    const data = await response.json();

    return data.map((item: { id: number; title: string; done: boolean }) => ({
        id: item.id,
        text: item.title,
        completed: item.done,
    }));
}

export const useTodo = () => {
    const [todoList, setTodoList] = useState<Todo[]>([]);
    const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
    const [refresh, setRefresh] = useState(false);

    useEffect(() => {
        const fetchTodos = async () => {
            const todos = await getTodos(); // simula a chamada para api externa depois de 800ms retorna a lista de tarefas
            setTodoList(todos);
        };

        fetchTodos();
    }, []);

    const addTodo = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);
        const todoItem = formData.get("todo") as string;

        if (!todoItem.trim()) return;

        await fetch("http://localhost:3000/todos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: todoItem }),
        });

        setTodoList(await getTodos());

        form.reset();
        setFilter("all");
    };

    const toggleTodoCompleted = async (id: number) => {
        const todo = todoList.find((item) => item.id === id);
        if (!todo) return;

        await fetch(`http://localhost:3000/todos/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ done: !todo.completed }),
        });

        setTodoList(await getTodos());
    };

    const filteredTodos = todoList.filter((todo) => {
        if (filter === "active") return !todo.completed;
        if (filter === "completed") return todo.completed;
        return true;
    });

    const clearCompleted = async () => {
    const completed = todoList.filter((todo) => todo.completed);

    await Promise.all(
        completed.map((todo) =>
            fetch(`http://localhost:3000/todos/${todo.id}`, {
                method: "DELETE",
            })
        )
    );

    setTodoList(await getTodos());
};

    const removeCompleted = async (id: number) => {
        await fetch(`http://localhost:3000/todos/${id}`, {
            method: "DELETE",
        });

        setTodoList(await getTodos());
    };

    return {
        addTodo,
        toggleTodoCompleted,
        filteredTodos,
        clearCompleted,
        setFilter,
        filter,
        removeCompleted,
        refresh,
        setRefresh,
    };
};
