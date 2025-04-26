import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

export default function ARTutorial() {
  return (
    <div className="space-y-6">
      <div className="aspect-video w-full">
        <iframe 
          src="https://viewer.assemblrworld.com/Embed/-KmXwGTJuzopxVmHUQ5x" 
          allow="camera; microphone; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; fullscreen" 
          allowFullScreen
          className="w-full h-full rounded-lg shadow-md"
        ></iframe>
      </div>

      <Card>
        <CardContent className="pt-6">
          <h3 className="text-2xl font-bold mb-4">Augmented Reality Experience (Beta)</h3>
          
          <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800 mb-6">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <p className="text-blue-800 dark:text-blue-300 font-medium">Beta Feature</p>
            </div>
            <p className="text-sm text-blue-700 dark:text-blue-400 ml-2">
              This augmented reality feature is currently in beta. For the best experience, please allow camera access and use a device with AR capabilities.
            </p>
          </div>
          
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Explore our interactive augmented reality experience that helps visualize medical procedures and anatomical structures in 3D space. This technology allows you to:
            </p>
            
            <ul className="list-disc list-inside space-y-2 ml-4 text-muted-foreground">
              <li>View detailed 3D models in your physical environment</li>
              <li>Interact with medical procedures from multiple angles</li>
              <li>Better understand spatial relationships in medical contexts</li>
              <li>Access a new dimension of learning through immersive technology</li>
            </ul>
            
            <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800">
              <p className="font-medium text-amber-800 dark:text-amber-300">How to use:</p>
              <ol className="list-decimal list-inside space-y-1 mt-2 ml-2 text-sm text-amber-700 dark:text-amber-400">
                <li>Allow camera access when prompted</li>
                <li>Point your device at a flat surface</li>
                <li>Follow on-screen instructions to interact with the AR content</li>
                <li>Use pinch gestures to resize and rotate the 3D models as needed</li>
              </ol>
            </div>
            
            <p className="text-sm text-muted-foreground mt-4">
              Note: AR functionality works best on newer devices with ARCore (Android) or ARKit (iOS) support. If you experience any issues, try using a different device or ensuring you have good lighting conditions.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}