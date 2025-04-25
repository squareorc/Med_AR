import { useRef, useEffect } from "react";
import { X, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Webcam from "react-webcam";
import { useWebcam } from "@/hooks/useWebcam";

interface CameraInterfaceProps {
  onClose: () => void;
  onCapture: (imageSrc: string) => void;
}

export default function CameraInterface({ onClose, onCapture }: CameraInterfaceProps) {
  const { webcamRef, startCamera, stopCamera, captureImage, error } = useWebcam();
  
  useEffect(() => {
    startCamera();
    
    // Clean up when component unmounts
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);
  
  const handleCapture = () => {
    const imageSrc = captureImage();
    if (imageSrc) {
      onCapture(imageSrc);
    }
  };

  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-medium">Camera Capture</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="relative w-full max-w-md mx-auto overflow-hidden rounded-lg">
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={{
              facingMode: "environment" // Use rear camera on mobile devices
            }}
            className="w-full h-auto"
            mirrored={false}
          />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="border-2 border-primary rounded-lg w-4/5 h-3/5 opacity-70"></div>
            </div>
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-primary/70 animate-[scan_2s_linear_infinite]"></div>
          </div>
        </div>
        
        {error && (
          <p className="text-destructive text-sm mt-2">{error}</p>
        )}
        
        <div className="flex justify-center space-x-4 mt-4">
          <Button onClick={handleCapture} size="lg">
            <Camera className="mr-2 h-4 w-4" />
            Capture
          </Button>
          <Button variant="outline" onClick={onClose} size="lg">
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
