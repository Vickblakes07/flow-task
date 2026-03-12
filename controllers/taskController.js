const supabase = require("../config/supabaseClient");
const { v4: uuidv4 } = require("uuid");

exports.createTask = async (req, res) => {
  const { title, description, assigned_to, due_date } = req.body;
  const { projectId } = req.params;

  const { data, error } = await supabase.from("tasks").insert([{ id: uuidv4(), project_id: projectId, title, description, assigned_to, status: "todo", due_date }]).select();
  if (error) return res.status(400).json(error);

  res.json(data[0]);
};

exports.getTasks = async (req, res) => {
  const { projectId } = req.params;
  const { data } = await supabase.from("tasks").select("*").eq("project_id", projectId);
  res.json(data);
};

exports.updateTask = async (req, res) => {
  const { id } = req.params;
  const { data } = await supabase.from("tasks").update(req.body).eq("id", id).select();
  res.json(data[0]);
};

exports.deleteTask = async (req, res) => {
  const { id } = req.params;
  await supabase.from("tasks").delete().eq("id", id);
  res.json({ message: "Task deleted" });
};