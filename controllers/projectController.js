const supabase = require("../config/supabaseClient");
const { v4: uuidv4 } = require("uuid");

exports.createProject = async (req, res) => {
  const { name, description } = req.body;
  const { data, error } = await supabase.from("projects").insert([{ id: uuidv4(), name, description, owner_id: req.user.id }]).select();
  if (error) return res.status(400).json(error);
  res.json(data[0]);
};

exports.getProjects = async (req, res) => {
  const { data } = await supabase.from("projects").select("*");
  res.json(data);
};

exports.getProject = async (req, res) => {
  const { data } = await supabase.from("projects").select("*").eq("id", req.params.id).single();
  res.json(data);
};

exports.updateProject = async (req, res) => {
  const { data } = await supabase.from("projects").update(req.body).eq("id", req.params.id).select();
  res.json(data[0]);
};

exports.deleteProject = async (req, res) => {
  await supabase.from("projects").delete().eq("id", req.params.id);
  res.json({ message: "Project deleted" });
};