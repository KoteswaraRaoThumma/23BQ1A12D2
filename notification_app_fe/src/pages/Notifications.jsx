import { useEffect, useState } from "react";
import { getNotifications } from "../services/notificationService";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  async function loadNotifications() {
    const data = [
  {
    ID: "1",
    Type: "Placement",
    Message: "Microsoft Hiring",
    Timestamp: "2026-06-04 17:12:01"
  },
  {
    ID: "2",
    Type: "Placement",
    Message: "AMD Hiring",
    Timestamp: "2026-06-04 16:50:01"
  },
  {
    ID: "3",
    Type: "Result",
    Message: "End Sem Results",
    Timestamp: "2026-06-04 16:15:46"
  },
  {
    ID: "4",
    Type: "Result",
    Message: "Internal Results",
    Timestamp: "2026-06-04 09:46:01"
  },
  {
    ID: "5",
    Type: "Event",
    Message: "Tech Fest",
    Timestamp: "2026-06-04 12:00:00"
  },
  {
    ID: "6",
    Type: "Event",
    Message: "Hackathon",
    Timestamp: "2026-06-04 11:00:00"
  },
  {
    ID: "7",
    Type: "Placement",
    Message: "Google Hiring",
    Timestamp: "2026-06-04 15:00:00"
  },
  {
    ID: "8",
    Type: "Result",
    Message: "Project Review",
    Timestamp: "2026-06-04 14:00:00"
  },
  {
    ID: "9",
    Type: "Event",
    Message: "Cultural Fest",
    Timestamp: "2026-06-04 13:00:00"
  },
  {
    ID: "10",
    Type: "Placement",
    Message: "Amazon Hiring",
    Timestamp: "2026-06-04 18:00:00"
  }
];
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
