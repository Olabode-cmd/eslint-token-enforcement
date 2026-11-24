type Task = { title: string; tag: string; tagStyle: string };
type Column = { name: string; tasks: Task[] };

const TAG_BRAND = "bg-tint text-brand";
const TAG_OK = "bg-line text-ok";
const TAG_ERROR = "bg-line text-error";

const COLUMNS: Column[] = [
  {
    name: "Backlog",
    tasks: [
      { title: "Draft Q3 launch plan", tag: "Planning", tagStyle: TAG_BRAND },
      { title: "Audit onboarding emails", tag: "Growth", tagStyle: TAG_OK },
    ],
  },
  {
    name: "In progress",
    tasks: [
      { title: "Ship billing page redesign", tag: "Design", tagStyle: TAG_BRAND },
      { title: "Fix checkout timeout", tag: "Bug", tagStyle: TAG_ERROR },
      { title: "Write API changelog", tag: "Docs", tagStyle: TAG_OK },
    ],
  },
  {
    name: "Done",
    tasks: [
      { title: "Migrate to new auth", tag: "Platform", tagStyle: TAG_BRAND },
      { title: "Customer interviews", tag: "Research", tagStyle: TAG_OK },
    ],
  },
];

export function BoardPreview() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          Everything your team is working on, at a glance
        </h2>
        <p className="mt-3 text-muted">
          Boards, lists and timelines that stay in sync, so nobody has to ask
          for a status update.
        </p>
      </div>

      <div className="mt-12 rounded-md border border-line bg-tint p-3 md:p-6">
        <div className="grid gap-4 md:grid-cols-3">
          {COLUMNS.map((column) => (
            <div key={column.name} className="rounded-md bg-paper p-4">
              <div className="flex items-center justify-between text-sm font-semibold">
                {column.name}
                <span className="rounded-sm bg-line px-2 py-0.5 text-xs font-medium text-muted">
                  {column.tasks.length}
                </span>
              </div>
              <ul className="mt-4 space-y-3">
                {column.tasks.map((task) => (
                  <li
                    key={task.title}
                    className="rounded-md border border-line p-3 text-sm"
                  >
                    <p className="font-medium">{task.title}</p>
                    <span
                      className={`mt-2 inline-block rounded-sm px-2 py-0.5 text-xs font-medium ${task.tagStyle}`}
                    >
                      {task.tag}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
