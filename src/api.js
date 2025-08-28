import axios from "axios";

const API_BASE = "http://localhost:3000/api/v1";

// Cameras
export const getCameras = async () => {
  try {
    const res = await axios.get(`${API_BASE}/cameras/`);
    return res.data.data;
  } catch (err) {
    console.error("Error fetching cameras:", err);
    return [];
  }
};

export const addCamera = async (camera) => {
  try {
    const res = await axios.post(`${API_BASE}/cameras/`, camera, {
      headers: { "Content-Type": "application/json" },
    });
    return res.data;
  } catch (err) {
    console.error("Error adding camera:", err);
  }
};

// Recordings
export const startRecording = async (cameraId) => {
  try {
    const res = await axios.post(`${API_BASE}/recordings/start/${cameraId}`);
    return res.data;
  } catch (err) {
    console.error("Error starting recording:", err);
  }
};

export const stopRecording = async (cameraId) => {
  try {
    const res = await axios.post(`${API_BASE}/recordings/stop/${cameraId}`);
    return res.data;
  } catch (err) {
    console.error("Error stopping recording:", err);
  }
};

export const getRecordings = async () => {
  try {
    const res = await axios.get(`${API_BASE}/recordings/`);
    return res.data.data;
  } catch (err) {
    console.error("Error fetching recordings:", err);
    return [];
  }
};

export const downloadRecording = (recordingId) => {
  window.open(`${API_BASE}/recordings/download/${recordingId}`, "_blank");
};
