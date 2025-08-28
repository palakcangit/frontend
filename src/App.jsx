import { useEffect, useState } from "react";
import { addCamera, downloadRecording, getCameras, getRecordings } from "./api";
import "./App.css";
import CameraCard from "./components/CameraCard";

function App() {
  const [cameras, setCameras] = useState([]);
  const [newCam, setNewCam] = useState({ name: "", rtspUrl: "" });
  const [recordings, setRecordings] = useState([]);

  useEffect(() => {
    fetchCameras();
    fetchRecordings();
  }, []);

  const fetchCameras = async () => {
    const data = await getCameras();
    setCameras(data);
  };

  const fetchRecordings = async () => {
    const data = await getRecordings();
    setRecordings(data);
  };

  const handleAddCamera = async () => {
    if (!newCam.name || !newCam.rtspUrl) return alert("Enter name and RTSP URL!");
    await addCamera({ ...newCam, pathName: newCam.name.replace(/\s+/g, "_") });
    setNewCam({ name: "", rtspUrl: "" });
    fetchCameras();
  };

  return (
    <div className="App">
      <h1>Camera Grid</h1>

      <div className="add-camera">
        <input
          type="text"
          placeholder="Camera Name"
          value={newCam.name}
          onChange={(e) => setNewCam({ ...newCam, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="RTSP URL"
          value={newCam.rtspUrl}
          onChange={(e) => setNewCam({ ...newCam, rtspUrl: e.target.value })}
        />
        <button onClick={handleAddCamera}>Add Camera</button>
      </div>

      <div className="camera-grid">
        {cameras.map((cam) => (
          <CameraCard key={cam._id} camera={cam} />
        ))}
      </div>

      <h2>Recordings</h2>
      <div className="recordings-list">
        {recordings.map((rec) => (
          <div key={rec._id} className="recording-item">
            <span>{rec.fileName}</span>
            <span>Status: {rec.status}</span>
            <button onClick={() => downloadRecording(rec._id)}>Download</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
