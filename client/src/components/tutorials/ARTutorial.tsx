import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle2, BadgeInfo } from "lucide-react";

export default function ARTutorial() {
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {selectedExperience ? (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">
              {selectedExperience === "bandage" ? "Basic Bandage Tutorial (AR)" : "Basic Anatomy for Kids (AR)"}
            </h3>
            <Button 
              variant="outline" 
              onClick={() => setSelectedExperience(null)}
              className="text-sm"
            >
              Back to Selection
            </Button>
          </div>
          
          <div className="aspect-video w-full">
            <iframe 
              src={
                selectedExperience === "bandage" 
                  ? "https://viewer.assemblrworld.com/Embed/-KmXwGTJuzopxVmHUQ5x" 
                  : "https://viewer.assemblrworld.com/Embed/-UScVCo8JajcLH5Lu8CL"
              }
              allow="camera; microphone; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; fullscreen" 
              allowFullScreen
              className="w-full h-full rounded-lg shadow-md"
            ></iframe>
          </div>
          
          {selectedExperience === "bandage" ? (
            <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
                <div>
                  <p className="font-medium text-green-800 dark:text-green-300">Basic Bandage Tutorial</p>
                  <p className="text-sm text-green-700 dark:text-green-400 mt-1">
                    Learn how to properly apply bandages to minor wounds using augmented reality. This tutorial will guide you through the proper techniques for bandaging different body parts.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-indigo-50 dark:bg-indigo-950/30 p-4 rounded-lg border border-indigo-200 dark:border-indigo-800">
              <div className="flex items-start gap-2">
                <BadgeInfo className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5" />
                <div>
                  <p className="font-medium text-indigo-800 dark:text-indigo-300">Basic Anatomy for Kids</p>
                  <p className="text-sm text-indigo-700 dark:text-indigo-400 mt-1">
                    An interactive AR experience designed to teach children about basic human anatomy. Visualize the human body systems in an engaging and educational way.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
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
                  Choose one of our interactive augmented reality experiences that help visualize medical procedures and anatomical structures in 3D space:
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <Button 
                    className="h-auto py-6 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-green-500 to-emerald-700 hover:from-green-600 hover:to-emerald-800"
                    onClick={() => setSelectedExperience("bandage")}
                  >
                    <span className="text-lg font-bold">Basic Bandage Tutorial</span>
                    <span className="text-sm opacity-90">Learn proper bandaging techniques</span>
                  </Button>
                  
                  <Button 
                    className="h-auto py-6 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-indigo-500 to-purple-700 hover:from-indigo-600 hover:to-purple-800"
                    onClick={() => setSelectedExperience("anatomy")}
                  >
                    <span className="text-lg font-bold">Basic Anatomy for Kids</span>
                    <span className="text-sm opacity-90">Explore human body systems</span>
                  </Button>
                </div>
                
                <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800">
                  <p className="font-medium text-amber-800 dark:text-amber-300">How to use AR experiences:</p>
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
        </>
      )}
    </div>
  );
}