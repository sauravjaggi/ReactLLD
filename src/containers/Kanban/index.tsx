import { useReducer, useState, useMemo } from "react";
import "./index.css";
import { useToast } from "../../app/ToastContext/ToastContext";
import CustomSelect from "../../components/common/Select/Index";
type taskstatus = "todo" | "in-progress" | "done";

type priority = "low" | "medium" | "high";

const options = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

interface Task {
  id: string;
  title: string;
  description: string;
  status: taskstatus;
  priority: priority;
  createdAt: number;
}

type Action =
  | {
      type: "MOVE_TASK";
      id: string;
      status: taskstatus;
    }
  | {
      type: "ADD_TASK";
      task: Task;
    }
  | {
      type: "EDIT_TASK";
      id: string;
      title: string;
    }
  | {
      type: "DELETE_TASK";
      id: string;
    };

const taskColumns: { id: taskstatus; title: string }[] = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" },
];

const initialTasks: Task[] = [
  {
    id: "task-1",
    title: "Build login page",
    description: "Implement responsive login UI",
    priority: "high",
    status: "todo",
    createdAt: Date.now() - 3000,
  },
  {
    id: "task-2",
    title: "Integrate products API",
    description: "Handle loading and error states",
    priority: "medium",
    status: "in-progress",
    createdAt: Date.now() - 2000,
  },
  {
    id: "task-3",
    title: "Set up project",
    description: "Create the React project structure",
    priority: "low",
    status: "done",
    createdAt: Date.now() - 1000,
  },
];

const taskReducer = (state: Task[], action: Action) => {
  switch (action.type) {
    case "ADD_TASK":
      return [action.task, ...state];
    case "DELETE_TASK":
      return state.filter((t) => t.id !== action.id);
    case "EDIT_TASK":
      return state.map((t) =>
        t.id === action.id ? { ...t, title: action.title } : t,
      );
    case "MOVE_TASK":
      return state.map((t) =>
        t.id === action.id ? { ...t, status: action.status } : t,
      );
    default:
      return state;
  }
};
interface TaskCardProps {
  task: Task;
}
const TaskCard = ({ task }: TaskCardProps) => {
  return (
    <article
      className="task-card"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", task.id);
        e.dataTransfer.effectAllowed = "move";
      }}
    >
      <h3>{task.title}</h3>
      <p>{task.description}</p>
    </article>
  );
};

const KanbanBoard = () => {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<priority>("low");
  const [formError, setFormError] = useState("");
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<priority | string>(
    "all",
  );
  const { addToast } = useToast();
  const addTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addToast("Task has been added successfully", "success");
    if (!title.trim()) {
      setFormError("Please Enter a Title");
      return;
    }
    if (!description.trim()) {
      setFormError("Please enter description");
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title,
      description: description,
      priority: priority,
      status: "todo",
      createdAt: Date.now(),
    };

    dispatch({ type: "ADD_TASK", task: newTask });

    setTitle("");
    setDescription("");
    setPriority("low");
    setFormError("");
  };

  const handleChangePriority = (value: string | string[]) => {
    if (typeof value === "string") {
      setPriority(value as priority);
    }
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchedPriority =
        priorityFilter === "all" || task.priority === priorityFilter;

      return matchesSearch && matchedPriority;
    });
  }, [search, priorityFilter, tasks]);

  const handleDrop = (e: React.DragEvent<HTMLElement>, status: taskstatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain");
    if (taskId) {
      dispatch({ type: "MOVE_TASK", id: taskId, status });
    }
  };
  return (
    <main className="kanban-page">
      <form className="task-form" onSubmit={addTask}>
        <label>
          Task Name
          <input
            value={title}
            placeholder="Enter title"
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </label>
        <label>
          Description
          <input
            value={description}
            placeholder="Add Description"
            onChange={(event) => setDescription(event.target.value)}
            required
          />
        </label>
        <label>
          Priority
          <CustomSelect
            options={options}
            value={priority}
            handleChange={handleChangePriority}
          />
        </label>
        <button type="submit">Add Task</button>
        {formError && <p role="alert">{formError}</p>}
      </form>

      <section className="board-toolbar" aria-label="Task filters">
        <label>
          Search tasks
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search title or description"
          />
        </label>

        <label>
          Priority
          <select
            value={priorityFilter}
            onChange={(event) =>
              setPriorityFilter(event.target.value as priority | "all")
            }
          >
            <option value="all">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </section>

      <section className="kanban-columns">
        {taskColumns.map((column) => {
          const columntasks = filteredTasks.filter(
            (t: Task) => t.status === column.id,
          );
          return (
            <section
              className="kanban-column"
              key={column.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              <header>{column.title}</header>
              {columntasks.map((task: Task) => (
                <TaskCard task={task} key={task.id} />
              ))}
            </section>
          );
        })}
      </section>
    </main>
  );
};

export default KanbanBoard;
