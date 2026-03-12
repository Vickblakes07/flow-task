const supabase = require("../config/supabaseClient");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");
const { v4: uuidv4 } = require("uuid");

exports.register = async (req, res) => {
  const { email, password, name } = req.body;
  const hash = await bcrypt.hash(password, 10);

  const { data, error } = await supabase
    .from("users")
    .insert([{ id: uuidv4(), email, password: hash, name }])
    .select();

  if (error) return res.status(400).json(error);

  res.json({ user: data[0] });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const { data } = await supabase.from("users").select("*").eq("email", email).single();
  if (!data) return res.status(404).json({ message: "User not found" });

  const valid = await bcrypt.compare(password, data.password);
  if (!valid) return res.status(401).json({ message: "Invalid password" });

  const token = generateToken(data);
  res.json({ token, user: data });
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  const { data: user } = await supabase.from("users").select("*").eq("email", email).single();
  if (!user) return res.status(404).json({ message: "User not found" });

  const resetToken = uuidv4();
  await supabase.from("users").update({ reset_token: resetToken }).eq("id", user.id);

  sendEmail(email, "Reset Password", `Use this token to reset password: ${resetToken}`);
  res.json({ message: "Password reset email sent (check console)" });
};

exports.resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  const { data: user } = await supabase.from("users").select("*").eq("reset_token", token).single();
  if (!user) return res.status(404).json({ message: "Invalid token" });

  const hash = await bcrypt.hash(newPassword, 10);
  await supabase.from("users").update({ password: hash, reset_token: null }).eq("id", user.id);

  res.json({ message: "Password reset successfully" });
};