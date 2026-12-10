import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "";

function displayName(user) {
  if (!user) return "";
  return user.first_name || user.firstName || user.email_id || user.emailId || "there";
}

export default function App() {
  const [apiStatus, setApiStatus] = useState("checking");
  // "loading" | "out" | "in" | "unavailable"
  const [auth, setAuth] = useState("loading");
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`${API}/api/health`)
      .then((r) => setApiStatus(r.ok ? "online" : "offline"))
      .catch(() => setApiStatus("offline"));
  }, []);

  useEffect(() => {
    const c = window.catalyst;
    if (!c || !c.auth) {
      setAuth("unavailable");
      return;
    }
    c.auth
      .isUserAuthenticated()
      .then((res) => {
        setUser(res && res.content ? res.content : res);
        setAuth("in");
      })
      .catch(() => setAuth("out"));
  }, []);

  useEffect(() => {
    if (auth === "out") window.catalyst.auth.signIn("login");
  }, [auth]);

  return (
    <main className="shell">
      <h1>Tally</h1>
      <p className="lede">Split bills with friends and see who owes whom.</p>

      {auth === "loading" && <p className="status">Checking your session…</p>}

      {auth === "unavailable" && (
        <p className="status offline" role="alert">
          Login isn’t available on this page. It only works on the deployed Slate site.
        </p>
      )}

      {auth === "out" && <div id="login" className="login-box" />}

      {auth === "in" && (
        <section className="welcome">
          <p className="status online">Signed in as {displayName(user)}</p>
          <button className="btn" onClick={() => window.catalyst.auth.signOut("/")}>
            Sign out
          </button>
        </section>
      )}

      <p className={`api ${apiStatus}`} role="status">
        {apiStatus === "checking" && "Connecting to the server…"}
        {apiStatus === "online" && "Server connected"}
        {apiStatus === "offline" && "Can’t reach the server."}
      </p>
    </main>
  );
}
