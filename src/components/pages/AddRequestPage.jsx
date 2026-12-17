import { useState } from "react";

export default function AddIncidentPage() {
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [requestID, setRequestID] = useState("");

  return (
    <div>
      <h1 class="display-4">Report your Incident Here</h1>
      <br />
      <hr />
      <br />
    </div>
  );
}
