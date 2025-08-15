const SUPABASE_URL = "https://ehwqkslykygjnhrpaxmn.supabase.co"; // from Supabase settings
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVod3Frc2x5a3lnam5ocnBheG1uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyNTczMDcsImV4cCI6MjA3MDgzMzMwN30.4bEJ-rV9b3hGJoy8_eruLd0PUlAGfwUeF_ZSJbp0QU8"; // from Supabase settings
// Initialize Supabase client
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Sign up a new user
async function signUp() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { error } = await supabaseClient.auth.signUp({ email, password });
  if (error) alert(error.message);
  else alert("Signed up! Please check your email to confirm.");
}

// Log in an existing user
async function logIn() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { error } = await supabaseClient.auth.signInWithPassword({
    email,
    password,
  });
  if (error) alert(error.message);
  else {
    document.getElementById("auth-section").style.display = "none";
    document.getElementById("notes-section").style.display = "block";
    loadNotes();
  }
}

// Add a new note
async function addNote() {
  const noteText = document.getElementById("note").value;
  const user = (await supabaseClient.auth.getUser()).data.user;

  if (!noteText) return alert("Note cannot be empty!");

  const { error } = await supabaseClient
    .from("notes")
    .insert([{ content: noteText, user_id: user.id }]);

  if (error) alert(error.message);
  else {
    document.getElementById("note").value = "";
    loadNotes();
  }
}

// Load all notes for the logged-in user
async function loadNotes() {
  const { data, error } = await supabaseClient
    .from("notes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return console.error(error);

  const list = document.getElementById("notes-list");
  list.innerHTML = "";
  data.forEach((n) => {
    const li = document.createElement("li");
    li.textContent = n.content;
    list.appendChild(li);
  });
}

// Log out the user
async function logOut() {
  await supabaseClient.auth.signOut();
  document.getElementById("auth-section").style.display = "block";
  document.getElementById("notes-section").style.display = "none";
}
