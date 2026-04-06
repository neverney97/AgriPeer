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

//  Check if current user has voted on a post
export async function checkVote(postId: string): Promise<boolean> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;

  const { data } = await supabase
    .from("votes")
    .select("id")
    .eq("user_id", user.id)
    .eq("post_id", postId)
    .single();

  return !!data;
}

// Tutorials
// Fetch all tutorials with barn info and author
export async function fetchTutorials(barnId?: string) {
  let query = supabase
    .from("tutorials")
    .select(
      `
        *,
        author:profiles(id, name, is_verified),
        barn:barns(id, name, icon),
        steps:tutorial_steps(id)
      `,
    )
    .order("created_at", { ascending: false });

  if (barnId) query = query.eq("barn_id", barnId);

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

// Fetch a single tutorial with all steps
export async function fetchTutorialById(tutorialId: string) {
  const { data, error } = await supabase
    .from("tutorials")
    .select(
      `
      *,
      author:profiles(id, name, is_verified),
      barn:barns(id, name, icon),
      steps:tutorial_steps(*)
    `,
    )
    .eq("id", tutorialId)
    .order("step_number", { foreignTable: "tutorial_steps" })
    .single();

  if (error) throw error;
  return data;
}

// Create a tutorial
export async function createTutorial(tutorial: {
  barn_id: string;
  title: string;
  summary?: string;
  season: string;
  read_time?: string;
}) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("tutorials")
    .insert({ ...tutorial, user_id: user.id })
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Add a step to a tutorial
export async function addTutorialStep(step: {
  tutorial_id: string;
  step_number: number;
  title: string;
  content: string;
  image_url?: string;
}) {
  const { data, error } = await supabase
    .from("tutorial_steps")
    .insert(step)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Verify a tutorial (increment verified count)
export async function verifyTutorial(tutorialId: string) {
  const { data, error } = await supabase
    .from("tutorials")
    .update({
      verified_count: supabase.rpc("increment", { row_id: tutorialId }),
    })
    .eq("id", tutorialId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Suggest post type using Claude AI
export async function suggestPostType(content: string): Promise<string> {
  const { data, error } = await supabase.functions.invoke('suggest-post-type', {
    body: { content },
  });

  if (error) throw error;
  return data.type ?? 'question';
}