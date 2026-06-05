import { TOKEN } from "../config/token";

export const Log = async (
  stack,
  level,
  packageName,
  message
) => {
  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`
        },
        body: JSON.stringify({
          stack,
          level,
          package: packageName,
          message
        })
      }
    );

    const data = await response.json();

    console.log("Log Response:", data);

  } catch (error) {

    console.error("Log Error:", error);

  }
};