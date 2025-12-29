import { useState } from "react";
import api from "../api";

export default function ShareReport({ reportId }) {
  const [email, setEmail] = useState("");

  const share = async () => {
    await api.post("/share", {
      report_id: reportId,
      shared_with_email: email
    });
    alert("Report shared");
  };

  return (
    <div>
      <input placeholder="Share with email" onChange={e => setEmail(e.target.value)} />
      <button onClick={share}>Share</button>
    </div>
  );
}
