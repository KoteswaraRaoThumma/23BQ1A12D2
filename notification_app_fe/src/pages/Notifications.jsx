import { useEffect, useState } from "react";
import { getNotifications } from "../services/notificationService";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  async function loadNotifications() {
    const data = await getNotifications();
    console.log("Notifications Data:", data);

    const priority = {
      Placement: 3,
      Result: 2,
      Event: 1
    };

    const sorted = data.sort((a, b) => {
      if (priority[b.Type] !== priority[a.Type]) {
        return priority[b.Type] - priority[a.Type];
      }

      return (
        new Date(b.Timestamp) -
        new Date(a.Timestamp)
      );
    });

    setNotifications(sorted.slice(0, 10));
  }

  return (
    <div>
      <h2>Top 10 Notifications</h2>

      {notifications.map((item) => (
        <div
          key={item.ID}
          style={{
            border: "1px solid white",
            margin: "10px",
            padding: "10px"
          }}
        >
          <h3>{item.Type}</h3>

          <p>{item.Message}</p>

          <small>{item.Timestamp}</small>
        </div>
      ))}
    </div>
  );
}

export default Notifications;