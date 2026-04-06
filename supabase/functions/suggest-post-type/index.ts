import Anthropic from "npm:@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: Deno.env.get("ANTHROPIC_API_KEY"),
});


// Edge Functions run on Deno (not Node.js). 
// This starts a server that listens for incoming HTTP requests
// from your React Native app.
Deno.serve(async (req) => {
  // Handle CORS
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "authorization, content-type",
      },
    });
  }

  try {
    const { content } = await req.json();

    // Browsers and mobile apps send a "preflight" OPTIONS request
    // before the real request to check if the server allows cross-origin 
    // requests. We return "ok" to allow it.
    if (!content) {
      return new Response(JSON.stringify({ error: "Content is required" }), {
        status: 400,
        headers: { "Content-type": "application/json" },
      });
    }

    // The Claude API call: This is where the AI magic happens
    // We send Claude a carefully written prompt that
    // Explains the context (AgriPeer, Ghanaian farmers)
    // Lists the 4 valid post types with descriptions
    // Asks Claude to classify the post
    // Tells Claude to reply with only the category key — no extra words
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max-tokens: 100,
      messages: [
        {
          role: "user",
          content: `You are an AI assistant for AgriPeer, a farming community app for Ghanaian farmers.
          
          Classify this farming post into exactly one of these categories:
          - troubleshoot: farmer has a problem with crops, livestock or equipment
          - tip: farmer is sharing useful advice or best practice
          - question: farmer is asking for information or opinions
          - foeSale: farmer is selling or buying something

          Post: "${content}

          Reply with ONLY the category key, nothing else. Example: troubleshoot`,
        },
      ],
    });

    // Extract the suggested type
    const suggested = message.content[0].type === "text"
      ? message.content[0].text.trim().toLowerCase()
      : "question";

    // Validate the response
    const validTypes = ["troubleshoot", "tip", "question", "forsale"];
    const type = validTypes.includes(suggested)
      ? suggested === "forsale" ? "forSale" : suggested
      : "question";

      return new Response(JSON.stringify({ type }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  }
});