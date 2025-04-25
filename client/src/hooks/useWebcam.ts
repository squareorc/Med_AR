import { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';

interface UseWebcamReturn {
  webcamRef: React.RefObject<Webcam>;
  stream: MediaStream | null;
  startCamera: () => Promise<void>;
  stopCamera: () => void;
  captureImage: () => string | null;
  error: string | null;
}

export function useWebcam(): UseWebcamReturn {
  const webcamRef = useRef<Webcam>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ 
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: "environment" // Prefer rear camera on mobile devices
          }
        });
        
        setStream(mediaStream);
        setError(null);
      } else {
        setError("Your browser doesn't support camera access");
      }
    } catch (err) {
      setError(`Camera access denied or not available: ${err instanceof Error ? err.message : String(err)}`);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => {
        track.stop();
      });
      setStream(null);
    }
  }, [stream]);

  const captureImage = useCallback(() => {
    if (!webcamRef.current) {
      setError("Camera not initialized");
      return null;
    }
    
    const imageSrc = webcamRef.current.getScreenshot();
    return imageSrc;
  }, []);

  return {
    webcamRef,
    stream,
    startCamera,
    stopCamera,
    captureImage,
    error
  };
}
