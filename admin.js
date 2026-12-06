
const supabaseClient = window.supabase.createClient(
  window.NOVARIX_SUPABASE_URL,
  window.NOVARIX_SUPABASE_ANON_KEY
);

const loginCard = document.getElementById("loginCard");
const dashboardCard = document.getElementById("dashboardCard");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

async function verifyAdmin(user) {
  const { data, error } = await supabaseClient
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !data) {
    await supabaseClient.auth.signOut();
    loginCard.hidden = false;
    dashboardCard.hidden = true;
    loginMessage.textContent =
      "You are not authorized as an administrator.";
    return;
  }

  loginCard.hidden = true;
  dashboardCard.hidden = false;

  document.getElementById("adminEmail").textContent =
    "Logged in: " + (user.email || "");
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = document.getElementById("loginButton");
  button.disabled = true;
  button.textContent = "PLEASE WAIT...";
  loginMessage.textContent = "";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const { data, error } = await supabaseClient.auth
    .signInWithPassword({ email, password });

  if (error) {
    loginMessage.textContent = error.message;
  } else {
    await verifyAdmin(data.user);
  }

  button.disabled = false;
  button.textContent = "SIGN IN";
});

document.getElementById("logoutButton")
  .addEventListener("click", async () => {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      document.getElementById("dashboardMessage")
        .textContent = error.message;
      return;
    }

    dashboardCard.hidden = true;
    loginCard.hidden = false;
    document.getElementById("password").value = "";
    loginMessage.textContent = "Successfully logged out.";
  });

async function checkExistingSession() {
  const { data } = await supabaseClient.auth.getSession();

  if (data.session) {
    await verifyAdmin(data.session.user);
  }
}

checkExistingSession();
      
