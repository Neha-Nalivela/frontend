import { useState } from "react";

function Features() {
  const [visibleSection, setVisibleSection] = useState(null);
  const [color1, setColor1] = useState("#ff0000");
  const [color2, setColor2] = useState("#00ff00");
  const [suggestion, setSuggestion] = useState("");

  const suggestCombination = () => {
    setSuggestion(`Suggested outfit: Combine ${color1} with ${color2}.`);
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Why Choose Styling AI?</h1>

      <div style={{ display: "flex", justifyContent: "space-around", padding: "50px", background: "#f5f5f5" }}>
        <div style={cardStyle} onClick={() => setVisibleSection("analysis")}>
          <img src="camera-icon.png" alt="" width="40" />
          <br />
          <strong>Instant Analysis</strong>
        </div>
        <div style={cardStyle} onClick={() => setVisibleSection("colorMatching")}>
          <img src="palette-icon.png" alt="" width="40" />
          <br />
          <strong>Color Matching</strong>
        </div>
        <div style={cardStyle} onClick={() => setVisibleSection("productLinks")}>
          <img src="bag-icon.png" alt="" width="40" />
          <br />
          <strong>Product Links</strong>
        </div>
        <div style={cardStyle} onClick={() => setVisibleSection("tips")}>
          <img src="star-icon.png" alt="" width="40" />
          <br />
          <strong>Professional Tips</strong>
        </div>
      </div>

      {visibleSection === "analysis" && (
        <div style={sectionStyle}>
          <h2>Upload a Photo</h2>
          <input type="file" accept="image/*" />
        </div>
      )}

      {visibleSection === "colorMatching" && (
        <div style={sectionStyle}>
          <h2>Pick Your Colors</h2>
          <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} />
          <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} />
          <button onClick={suggestCombination}>Suggest Outfit</button>
          <p>{suggestion}</p>
        </div>
      )}

      {visibleSection === "productLinks" && (
        <div style={sectionStyle}>
          <h2>Recommended Products</h2>
          <ul>
            <li><a href="https://example.com/product1" target="_blank">Product 1</a></li>
            <li><a href="https://example.com/product2" target="_blank">Product 2</a></li>
          </ul>
        </div>
      )}

      {visibleSection === "tips" && (
        <div style={sectionStyle}>
          <h2>Styling Tips</h2>
          <p>Here are some professional styling tips...</p>
        </div>
      )}
    </div>
  );
}

const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  width: "200px",
  textAlign: "center",
  cursor: "pointer",
  transition: "0.3s",
  boxShadow: "0 0 5px rgba(0,0,0,0.1)"
};

const sectionStyle = {
  padding: "50px",
  textAlign: "center"
};

export default Features;
