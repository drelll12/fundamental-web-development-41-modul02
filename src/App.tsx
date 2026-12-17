import { useState, type FormEvent } from 'react'
import heroImg from './assets/Bitmap (1).png'
import './App.css'

type Todo = {
  id: number
  text: string
  completed: boolean
}

type Filter = 'all' | 'active' | 'completed'

const startingTodos: Todo[] = [
  { id: 1, text: 'Complete online JavaScript course', completed: true },
  { id: 2, text: 'Jog around the park 3x', completed: false },
  { id: 3, text: '10 minutes meditation', completed: false },
  { id: 4, text: 'Read for 1 hour', completed: false },
  { id: 5, text: 'Pick up groceries', completed: false },
  { id: 6, text: 'Complete Todo App on Frontend Mentor', completed: false },
]

const filters: Filter[] = ['all', 'active', 'completed']

function App() {
  const [todos, setTodos] = useState(startingTodos)
  const [filter, setFilter] = useState<Filter>('all')

  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeCount = todos.filter((todo) => !todo.completed).length

  function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const text = new FormData(form).get('todo')?.toString().trim()

    if (!text) return

    setTodos((currentTodos) => [
      ...currentTodos,
      { id: Date.now(), text, completed: false },
    ])
    form.reset()
  }

  function toggleTodo(id: number) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function clearCompleted() {
    setTodos((currentTodos) => currentTodos.filter((todo) => !todo.completed))
  }

  return (
    <main className="min-h-screen bg-base-200 text-base-content">
      <header
        className="hero-banner relative h-72 bg-cover bg-center text-white sm:h-80"
        style={{ backgroundImage: `url("${heroImg}")` }}
      >
        <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-10 sm:px-8 sm:pt-14">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-white/75">
                Make room for what matters
              </p>
              <h1 className="text-4xl font-black tracking-[0.18em] sm:text-5xl">
                TODO
              </h1>
              <p className="mt-3 text-sm text-white/85 sm:text-base">
                A little progress every day adds up.
              </p>
            </div>
            <span className="badge badge-lg border-white/30 bg-white/15 text-white">
              {activeCount} left
            </span>
          </div>
        </div>
      </header>

      <section className="relative z-10 mx-auto -mt-24 w-full max-w-3xl px-4 pb-12 sm:-mt-28 sm:px-6">
        <form
          className="card card-side flex-row items-center gap-2 bg-base-100 p-3 shadow-xl sm:gap-3 sm:p-4"
          onSubmit={addTodo}
        >
          <span
            aria-hidden="true"
            className="h-5 w-5 shrink-0 rounded-full border-2 border-base-300 sm:ml-2 sm:h-6 sm:w-6"
          />
          <input
            className="input input-ghost min-w-0 flex-1 text-sm focus:outline-none sm:text-base"
            type="text"
            name="todo"
            placeholder="What needs to get done?"
            aria-label="Create a new todo"
          />
          <button className="btn btn-primary btn-sm sm:btn-md" type="submit">
            Add task
          </button>
        </form>

        <section
          className="card mt-5 overflow-hidden bg-base-100 shadow-xl sm:mt-6"
          aria-label="Todo list"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-base-200 px-5 py-5 sm:px-7">
            <div>
              <h2 className="text-lg font-bold sm:text-xl">Your tasks</h2>
              <p className="mt-1 text-sm text-base-content/60">
                Keep your next step in sight.
              </p>
            </div>
            <span className="badge badge-ghost">
              {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
            </span>
          </div>

          <nav
            className="px-4 pt-4 sm:px-6"
            aria-label="Filter todos"
            role="tablist"
          >
            <div className="tabs tabs-boxed w-fit bg-base-200">
              {filters.map((item) => (
                <button
                  className={`tab capitalize ${filter === item ? 'tab-active' : ''}`}
                  type="button"
                  key={item}
                  role="tab"
                  aria-selected={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </nav>

          {visibleTodos.length > 0 ? (
            <ul className="px-4 pb-2 pt-2 sm:px-6">
              {visibleTodos.map((todo) => (
                <li key={todo.id}>
                  <label className="flex min-h-14 cursor-pointer items-center gap-4 rounded-lg border-b border-base-200 px-3 py-3 transition-colors last:border-b-0 hover:bg-base-200/60 sm:px-4">
                    <input
                      className="checkbox checkbox-primary checkbox-sm"
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <span
                      className={`min-w-0 flex-1 break-words text-sm sm:text-base ${
                        todo.completed
                          ? 'text-base-content/40 line-through'
                          : 'text-base-content'
                      }`}
                    >
                      {todo.text}
                    </span>
                    {todo.completed && (
                      <span className="badge badge-success badge-outline badge-sm">
                        Done
                      </span>
                    )}
                  </label>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-xl text-primary">
                ✓
              </div>
              <p className="font-semibold">Nothing here for now</p>
              <p className="mt-1 text-sm text-base-content/60">
                {filter === 'completed'
                  ? 'Completed tasks will show up here.'
                  : 'Add a task above to get started.'}
              </p>
            </div>
          )}

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-base-200 px-5 py-4 text-sm text-base-content/60 sm:px-7">
            <span>
              {activeCount} {activeCount === 1 ? 'item' : 'items'} left
            </span>
            <button
              className="btn btn-ghost btn-sm text-error"
              type="button"
              onClick={clearCompleted}
              disabled={!todos.some((todo) => todo.completed)}
            >
              Clear completed
            </button>
          </footer>
        </section>

        <p className="mt-6 text-center text-sm text-base-content/50">
          Stay organized, one task at a time.
        </p>
      </section>
    </main>
  )
}

export default App
