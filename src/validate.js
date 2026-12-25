const isText = (value) => typeof value === "string" && value.trim() !== "";

const validateTask = (body = {}) => {
  const errors = [];
  if (!isText(body.title)) errors.push("title is required");
  if (!isText(body.description)) errors.push("description is required");
  if (body.completed !== undefined && typeof body.completed !== "boolean") {
    errors.push("completed must be true or false");
  }
  return errors;
};

module.exports = validateTask;