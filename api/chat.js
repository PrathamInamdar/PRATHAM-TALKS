export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { message, image } = req.body || {};

    if ((!message || typeof message !== "string") && !image) {
      return res.status(400).json({
        error: "Please enter a message or upload an image."
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing in Vercel."
      });
    }

    const parts = [];

    // Add image if provided
    if (image) {
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
      ];

      if (
        !allowedTypes.includes(image.mimeType) ||
        typeof image.data !== "string" ||
        image.data.length > 4 * 1024 * 1024
      ) {
        return res.status(400).json({
          error: "Invalid image. Please upload a smaller JPG, PNG, or WebP image."
        });
      }

      parts.push({
        inlineData: {
          mimeType: image.mimeType,
          data: image.data
        }
      });
    }

    // Add text if provided
    if (message && message.trim()) {
      parts.push({
        text: message
      });
    } else if (image) {
      parts.push({
        text: "Describe this image and explain what you can see."
      });
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{
            role: "user",
            parts: parts
          }],
          generationConfig: {
            maxOutputTokens: 2048
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", response.status, data);

      return res.status(502).json({
        error: data.error?.message ||
          "Gemini API error. Check your API key and quota."
      });
    }

    const answer =
      data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("") || "No response received.";

    return res.status(200).json({ answer });

  } catch (error) {
    console.error("Backend error:", error);

    return res.status(500).json({
      error: "Backend error. Please try again."
    });
  }
}
