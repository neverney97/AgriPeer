import { supabase } from "./supabase";

// ─── Posts ────────────────────────────────────────────────────────────────────

// Fetch all posts with author profile and barn info
export async function fetchPosts() {
  const { data, error } = await supabase
    .from("posts")
    .select(
      `
      *,
      author:profiles(id, name, is_verified),
      barn:barns(id, name, icon)
    `,
    )
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

// Fetch posts for a specific barn
export async function fetchBarnPosts(barnId: string) {
  const { data, error } = await supabase
    .from("posts")
    .select(
      `
      *,
      author:profiles(id, name, is_verified),
      barn:barns(id, name, icon)
    `,
    )
    .eq("barn_id", barnId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

// Create a new post
export async function createPost(post: {
  barn_id: string;
  type: string;
  content: string;
  tags?: string[];
  region?: string;
}) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("posts")
    .insert({ ...post, user_id: user.id })
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ─── Barns ────────────────────────────────────────────────────────────────────

// Fetch all barns
export async function fetchBarns() {
  const { data, error } = await supabase
    .from("barns")
    .select("*")
    .order("member_count", { ascending: false });

  if (error) throw error;
  return data;
}

// Fetch barns the current user has joined
export async function fetchMyBarns() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("barn_members")
    .select(
      `
      barn:barns(*)
    `,
    )
    .eq("user_id", user.id);

  if (error) throw error;
  return data?.map((d) => d.barn) ?? [];
}

// Join a barn
export async function joinBarn(barnId: string) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase
    .from("barn_members")
    .insert({ user_id: user.id, barn_id: barnId });

  if (error) throw error;
}

// Leave a barn
export async function leaveBarn(barnId: string) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase
    .from("barn_members")
    .delete()
    .eq("user_id", user.id)
    .eq("barn_id", barnId);

  if (error) throw error;
}

// ─── Comments ─────────────────────────────────────────────────────────────────

// Fetch comments for a post
export async function fetchComments(postId: string) {
  const { data, error } = await supabase
    .from("comments")
    .select(
      `
      *,
      author:profiles(id, name, is_verified)
    `,
    )
    .eq("post_id", postId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data;
}

// Create a comment
export async function createComment(comment: {
  post_id: string;
  content: string;
  parent_id?: string;
}) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("comments")
    .insert({ ...comment, user_id: user.id })
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ─── Votes ────────────────────────────────────────────────────────────────────

// Upvote a post
export async function upvotePost(postId: string) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase
    .from("votes")
    .insert({ user_id: user.id, post_id: postId });

  if (error) throw error;
}

// Remove upvote from a post
export async function removeUpvote(postId: string) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase
    .from("votes")
    .delete()
    .eq("user_id", user.id)
    .eq("post_id", postId);

  if (error) throw error;
}

// ─── Profile ──────────────────────────────────────────────────────────────────

// Fetch current user profile
export async function fetchProfile() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("profiles")
    .select(
      `
      *,
      crops:user_crops(crop)
    `,
    )
    .eq("id", user.id)
    .single();

  if (error) throw error;
  return data;
}

// Update current user profile
export async function updateProfile(profile: {
  name?: string;
  region?: string;
  role?: string;
  language?: string;
}) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("profiles")
    .update(profile)
    .eq("id", user.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ─── Notifications ────────────────────────────────────────────────────────────

// Fetch current user notifications
export async function fetchNotifications() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("notifications")
    .select(
      `
      *,
      actor:profiles(id, name)
    `,
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

// Mark all notifications as read
export async function markAllNotificationsRead() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("user_id", user.id);

  if (error) throw error;
}
