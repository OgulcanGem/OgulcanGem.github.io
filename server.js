import { OpenRouter } from "@openrouter/sdk";

// Instantiate OpenRouter client
// Access the API key from environment variables
const openrouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY // Use the environment variable
});

// Function to get AI response from OpenRouter's model
async function getAIResponseFromOpenRouter(message) {
  try {
    console.log("Sending request to OpenRouter AI...");

    // Send the request to the OpenRouter API for a chat response
    const stream = await openrouter.chat.send({
      model: "tngtech/tng-r1t-chimera:free", // Free model from OpenRouter
      messages: [
        {
          "role": "user",
          "content": message
        }
      ],
      stream: true
    });

    // Handling the streamed response
    let response = '';
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        response += content;
      }
    }

    console.log('Generated response:', response);
    return response;

  } catch (error) {
    console.error("Error occurred:", error.message);
    return 'Error generating response.';
  }
}


