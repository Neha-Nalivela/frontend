import { useState } from "react";
import Home from "./Home";
import Upload from "./Upload";
import Features from "./Features";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      {page === "home" && (
        <Home
          goToUpload={() => setPage("upload")}
          goToFeatures={() => setPage("features")}
        />
      )}
      {page === "upload" && <Upload goBack={() => setPage("home")} />}
      {page === "features" && <Features />}

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("upload")}>Upload</button>
        <button onClick={() => setPage("features")}>Features</button>
      </div>
    </div>
  );
}

export default App;
