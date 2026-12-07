import serverless from "serverless-http";
import { connectDatabase } from "../../server/database.js";
import createApp from "../../server/express.js";

const serve = serverless(createApp());
const functionPrefix = "/.netlify/functions/portfolio-api";

export async function handler(event, context) {
  context.callbackWaitsForEmptyEventLoop = false;
  try {
    await connectDatabase();
  } catch (error) {
    console.error("MongoDB unavailable (%s).", error.name);
    return {
      statusCode: 503,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: JSON.stringify({ error: "The portfolio database is temporarily unavailable." }),
    };
  }

  // Netlify can pass the rewritten function path or the original public path.
  const path = event.path.startsWith(functionPrefix + "/")
    ? event.path.slice(functionPrefix.length)
    : event.path;
  return serve({ ...event, path }, context);
}
