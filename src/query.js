const SORT_FIELDS = ["id", "title"];

const queryTasks = (tasks, query) => {
  const { completed, search, sort = "id", order = "asc" } = query;
  const page = Number(query.page ?? 1);
  const limit = Number(query.limit ?? 10);

  const valid =
    Number.isInteger(page) && page > 0 &&
    Number.isInteger(limit) && limit > 0 && limit <= 100 &&
    [undefined, "true", "false"].includes(completed) &&
    (search === undefined || typeof search === "string") &&
    SORT_FIELDS.includes(sort) &&
    ["asc", "desc"].includes(order);

  if (!valid) return null;

  let result = [...tasks];

  if (completed !== undefined) {
    result = result.filter((task) => String(task.completed) === completed);
  }
  if (search) {
    const term = search.toLowerCase();
    result = result.filter((task) => task.title.toLowerCase().includes(term));
  }

  const direction = order === "asc" ? 1 : -1;
  result.sort((a, b) =>
    sort === "id" ? (a.id - b.id) * direction : a.title.localeCompare(b.title) * direction
  );

  const start = (page - 1) * limit;

  return {
    page,
    limit,
    total: result.length,
    data: result.slice(start, start + limit),
  };
};

module.exports = queryTasks;