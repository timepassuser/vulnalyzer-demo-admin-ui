import React, { useState } from "react";
import { QueryClient, QueryClientProvider, useQuery } from "react-query";
import { fetchAuditEvents, fetchUserDetails } from "./api";

const queryClient = new QueryClient();

function AuditEvents() {
  const [userId, setUserId] = useState("1001");
  const eventsQuery = useQuery(["audit-events", userId], () => fetchAuditEvents(userId));
  const userQuery = useQuery(["user-details", userId], () => fetchUserDetails(userId), {
    enabled: Boolean(userId)
  });

  return (
    <main>
      <h1>Admin Audit Console</h1>
      <label htmlFor="userId">User ID</label>
      <input
        id="userId"
        value={userId}
        onChange={(event) => setUserId(event.target.value)}
      />

      <section>
        <h2>User</h2>
        <pre>{JSON.stringify(userQuery.data || userQuery.error?.message || "Loading", null, 2)}</pre>
      </section>

      <section>
        <h2>Recent Events</h2>
        <pre>{JSON.stringify(eventsQuery.data || eventsQuery.error?.message || "Loading", null, 2)}</pre>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuditEvents />
    </QueryClientProvider>
  );
}
