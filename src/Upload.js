import { useState } from "react";
import axios from "axios";
import "./Upload.css";

function Upload({ goBack }) {
  const [image, setImage] = useState(null);
  const [event, setEvent] = useState("");
  const [weather, setWeather] = useState("");
  const [gender, setGender] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timeTaken, setTimeTaken] = useState(null);

  const sendImage = async () => {
    if (!image) return alert("Upload image first");

    const formData = new FormData();
    formData.append("image", image);
    formData.append("event", event);
    formData.append("weather", weather);
    formData.append("gender", gender);

    setLoading(true);
    setResult(null);
    setTimeTaken(null);

    const startTime = Date.now();

    try {
      const res = await axios.post(
        "http://localhost:8000/analyze", // Make sure Flask is running
        formData
      );
      const endTime = Date.now();
      const seconds = ((endTime - startTime) / 1000).toFixed(2);
      setTimeTaken(seconds);

      setResult(res.data);
    } catch (err) {
      setResult({ error: "Backend error or connection refused" });
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div class="hero">
    <div className="container">
      <h2>StyleSense AI</h2>
      <button className="back-btn" onClick={goBack}>Back to Home</button>

      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <br /><br />

      <div className="select-row">
  <select onChange={(e) => setEvent(e.target.value)}>
    <option value="">Select Event</option>
    <option>Casual</option>
    <option>Party</option>
    <option>Office</option>
    <option>Wedding</option>
  </select>

  <select onChange={(e) => setWeather(e.target.value)}>
    <option value="">Weather</option>
    <option>Hot</option>
    <option>Cold</option>
    <option>Rainy</option>
    <option>Humid</option>
  </select>

  <select onChange={(e) => setGender(e.target.value)}>
    <option value="">Gender</option>
    <option>Male</option>
    <option>Female</option>
    <option>Other</option>
  </select>
</div>

      <br /><br />

      <button onClick={sendImage}>Analyze Style</button>

      <br /><br />

      {loading && (
        <div style={{ textAlign: "center", margin: "20px" }}>
          <div className="spinner"></div>
          <p>Generating and downloading image...</p>
        </div>
      )}

      {timeTaken && !loading && (
        <p style={{ textAlign: "center" }}>Time taken: {timeTaken} seconds</p>
      )}

      {result && !result.error && !loading && (
        <div className="result-card">
          <h3>Skin Tone</h3>
          <p>{result.skinTone}</p>

          <h3>Recommendation</h3>
          <p>{result.recommendation}</p>

          {result.image && (
            <img
              src={`data:image/png;base64,${result.image}`}
              alt="AI outfit"
              style={{
                width: "300px",
                margin: "20px auto",
                display: "block"
              }}
            />
          )}
        </div>
      )}

      {result?.error && !loading && (
        <p style={{ color: "red", textAlign: "center" }}>{result.error}</p>
      )}
    </div>
    </div>
  );
}

export default Upload;
