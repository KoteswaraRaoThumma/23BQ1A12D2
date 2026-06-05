import { useEffect } from "react";
import { Log } from "../middleware/logger";

function Navbar() {

  useEffect(() => {

    Log(
      "frontend",
      "info",
      "component",
      "Navbar loaded"
    );

  }, []);

  return (
    <h2>Notification System</h2>
  );
}

export default Navbar;