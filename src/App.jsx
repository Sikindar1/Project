import { useState } from "react";
import ImageGenerator from "./components/ImageGenerator";
import PromptHistory from "./components/PromptHistory";

function App() {
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [currentPrompt, setCurrentPrompt] = useState("");

  const handleGenerate = async (prompt) => {
    setLoading(true);
    setImageUrl("");
    setCurrentPrompt(prompt);

    const hfToken = import.meta.env.VITE_HF_TOKEN;
    const endpoint = "https://api-inference.huggingface.co/models/CompVis/stable-diffusion-v1-4"



    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${hfToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: prompt }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Image generation failed.");
      }

      const blob = await response.blob();
      const imageObjectUrl = URL.createObjectURL(blob);
      setImageUrl(imageObjectUrl);
      setHistory((prev) => [{ prompt, url: imageObjectUrl }, ...prev]);
    } catch (error) {
      console.error("Image generation error:", error);
      alert("Image generation failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Utility to format filename
  const formatFileName = (text) =>
    text.replace(/[^a-z0-9]/gi, "_").toLowerCase();

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-blue-100 to-purple-200">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-6">
        AI Image Generator
      </h1>

      <ImageGenerator onGenerate={handleGenerate} loading={loading} />

      {imageUrl && (
        <div className="text-center mt-6">
          <img
            src={imageUrl}
            alt="Generated"
            className="mx-auto rounded-xl shadow-lg max-h-[300px]"
          />
          <a
            href={imageUrl}
            download={`${formatFileName(currentPrompt)}.png`}
            className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Download Image
          </a>
        </div>
      )}

      <PromptHistory history={history} />
    </div>
  );
}

export default App;
