import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "";

export default function App() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    fetch(`${API}/api/health`)
      .then((r) => (r.ok ? setStatus("online") : setStatus("offline")))
      .catch(() => setStatus("offline"));
  }, []);

  return (
    <main className="shell">
      <h1>Tally</h1>
      <p className="lede">Split bills with friends and see who owes whom.</p>
      <p className={`status ${status}`} role="status">
        {status === "checking" && "Connecting to the server…"}
        {status === "online" && "Server connected"}
        {status === "offline" && "Can’t reach the server. Check VITE_API_URL and that the API is deployed."}
      </p>
    </main>
  );
}
