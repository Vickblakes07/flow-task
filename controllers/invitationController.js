const supabase = require("../config/supabaseClient");
const { v4: uuidv4 } = require("uuid");

exports.inviteUser = async (req, res) => {
  const { email } = req.body;
  const project_id = req.params.projectId;

  const { data: user } = await supabase.from("users").select("*").eq("email", email).single();
  if (!user) return res.status(404).json({ message: "User not found" });

  const { data, error } = await supabase.from("invitations").insert([{ id: uuidv4(), project_id, inviter_id: req.user.id, invitee_id: user.id, status: "pending" }]).select();
  if (error) return res.status(400).json(error);

  res.json({ message: "Invitation sent", invitation: data[0] });
};

exports.acceptInvitation = async (req, res) => {
  const { id } = req.params;

  const { data: inv } = await supabase.from("invitations").update({ status: "accepted" }).eq("id", id).eq("invitee_id", req.user.id).select().single();
  if (!inv) return res.status(404).json({ message: "Invitation not found" });

  const { data: member } = await supabase.from("project_members").insert([{ id: uuidv4(), project_id: inv.project_id, user_id: req.user.id, role: "member", status: "accepted" }]).select();
  res.json({ message: "Invitation accepted", member: member[0] });
};