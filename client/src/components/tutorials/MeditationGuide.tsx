import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, RefreshCw } from "lucide-react";

export default function MeditationGuide() {
  const [isActive, setIsActive] = useState(false);
  const [time, setTime] = useState(300); // 5 minutes in seconds
  const [breathPhase, setBreathPhase] = useState<"inhale" | "exhale">("inhale");
  const [breathTimer, setBreathTimer] = useState(4); // 4 seconds for each breath phase
  const [progress, setProgress] = useState(0);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const breathIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Reset everything to initial state
  const resetMeditation = () => {
    setIsActive(false);
    setTime(300);
    setBreathPhase("inhale");
    setBreathTimer(4);
    setProgress(0);
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    if (breathIntervalRef.current) {
      clearInterval(breathIntervalRef.current);
      breathIntervalRef.current = null;
    }
  };

  // Handle main timer
  useEffect(() => {
    if (isActive && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => {
          const newTime = prev - 1;
          setProgress(((300 - newTime) / 300) * 100);
          return newTime;
        });
      }, 1000);
    } else if (time === 0) {
      setIsActive(false);
      setProgress(100);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, time]);

  // Handle breath timing
  useEffect(() => {
    if (isActive) {
      breathIntervalRef.current = setInterval(() => {
        setBreathTimer((prev) => {
          if (prev <= 1) {
            setBreathPhase((prevPhase) => (prevPhase === "inhale" ? "exhale" : "inhale"));
            return 4; // Reset to 4 seconds
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (breathIntervalRef.current) {
        clearInterval(breathIntervalRef.current);
      }
    };
  }, [isActive]);

  // Format time to mm:ss
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Toggle meditation
  const toggleMeditation = () => {
    setIsActive((prev) => !prev);
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-md overflow-hidden">
        <CardContent className="p-6">
          <h3 className="text-2xl font-bold mb-6 text-center">Guided Breathing Meditation</h3>
          
          <div className="flex flex-col items-center justify-center space-y-8">
            <div className="w-full max-w-md">
              <Progress value={progress} className="h-2" />
              <p className="text-center mt-2 text-sm text-muted-foreground">
                {time > 0 ? `Remaining time: ${formatTime(time)}` : "Meditation complete"}
              </p>
            </div>
            
            <div 
              className={`
                w-48 h-48 rounded-full flex items-center justify-center 
                transition-all duration-1000 ease-in-out
                ${breathPhase === "inhale" 
                  ? "bg-blue-100 dark:bg-blue-900/40 scale-100" 
                  : "bg-indigo-100 dark:bg-indigo-900/40 scale-90"
                }
              `}
            >
              <div className="text-center">
                <p className="text-3xl font-bold">
                  {breathPhase === "inhale" ? "Inhale" : "Exhale"}
                </p>
                <p className="text-xl mt-2">{breathTimer}</p>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <Button
                variant="outline"
                size="icon"
                onClick={resetMeditation}
                disabled={!isActive && time === 300}
              >
                <RefreshCw className="h-5 w-5" />
              </Button>
              <Button onClick={toggleMeditation} size="lg" className="w-32">
                {isActive ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
                {isActive ? "Pause" : "Start"}
              </Button>
            </div>
          </div>
          
          <div className="mt-8 space-y-4">
            <h4 className="font-bold text-lg">Benefits of Deep Breathing Meditation</h4>
            <ul className="list-disc list-inside space-y-2 ml-2 text-muted-foreground">
              <li>Reduces anxiety and stress levels</li>
              <li>Lowers blood pressure and heart rate</li>
              <li>Improves focus and mental clarity</li>
              <li>Helps manage panic attacks</li>
              <li>Promotes better sleep quality</li>
              <li>Increases oxygen flow to muscles and brain</li>
            </ul>
            
            <h4 className="font-bold text-lg mt-4">How to Practice</h4>
            <ol className="list-decimal list-inside space-y-2 ml-2 text-muted-foreground">
              <li>Find a comfortable seated position</li>
              <li>Close your eyes or maintain a soft gaze</li>
              <li>Follow the breathing rhythm shown on screen</li>
              <li>Inhale through your nose for 4 seconds</li>
              <li>Exhale through your mouth for 4 seconds</li>
              <li>Continue for the full 5-minute session</li>
            </ol>
            
            <p className="text-sm mt-4">
              For maximum benefit, try to practice this meditation daily. Over time, you may extend your sessions to 10-15 minutes.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}