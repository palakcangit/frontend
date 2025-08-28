import Hls from "hls.js";
import { useEffect, useRef, useState } from "react";
import { startRecording, stopRecording } from "../api";

const CameraCard = ({ camera }) => {
  const videoRef = useRef();
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    if (camera.streamUrl && videoRef.current) {
      const video = videoRef.current;
      const streamUrl = `http://localhost:8888/${camera.streamUrl}`;

      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(streamUrl);
        hls.attachMedia(video);
        return () => hls.destroy();
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = streamUrl;
      }
    }
  }, [camera.streamUrl]);

  const handleStartRecording = async () => {
    await startRecording(camera._id);
    setIsRecording(true);
  };

  const handleStopRecording = async () => {
    await stopRecording(camera._id);
    setIsRecording(false);
  };

  return (
    <div className="camera-card">
      <video ref={videoRef} controls autoPlay muted width="100%" />
      <h3>{camera.name}</h3>
      <div className="record-buttons">
        {!isRecording ? (
          <button onClick={handleStartRecording} className="start-btn">
            Start Recording
          </button>
        ) : (
          <button onClick={handleStopRecording} className="stop-btn">
            Stop Recording
          </button>
        )}
      </div>
    </div>
  );
};

export default CameraCard;
