const supabase = require("../config/supabaseClient");

exports.getProfile = async (req, res) => {
  const { data } = await supabase.from("users").select("-password").eq("id", req.user.id).single();
  res.json(data);
};

exports.editProfile = async (req, res) => {
  const { name, email } = req.body;
  const { data, error } = await supabase.from("users").update({ name, email }).eq("id", req.user.id).select().single();
  if (error) return res.status(400).json(error);
  res.json(data);
};

exports.getUsers = async (req, res) => {
  const { data } = await supabase.from("users").select("-password");
  res.json(data);
};

exports.getUser = async (req, res) => {
  const { data } = await supabase.from("users").select("-password").eq("id", req.params.id).single();
  res.json(data);
};