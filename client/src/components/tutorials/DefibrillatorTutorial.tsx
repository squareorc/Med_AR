import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export default function DefibrillatorTutorial() {
  return (
    <div className="space-y-6">
      <div className="aspect-video w-full">
        <iframe
          className="w-full h-full rounded-lg shadow-md"
          src="https://www.youtube.com/embed/UFvL7wTFzl0"
          title="How to Use a Defibrillator"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <p className="text-xs text-muted-foreground mt-1 text-center">
          Note: This is a placeholder video. Replace with your uploaded defibrillator tutorial video.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <h3 className="text-2xl font-bold mb-4">How to Use an Automated External Defibrillator (AED)</h3>
          
          <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg border border-red-200 dark:border-red-800 mb-6">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
              <p className="text-red-800 dark:text-red-300 font-medium">Important Safety Information</p>
            </div>
            <p className="text-sm text-red-700 dark:text-red-400 ml-2">
              Using a defibrillator (AED) can save lives during cardiac arrest. Always call emergency services (911) first before using an AED.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Step 1: Check Responsiveness and Call for Help</h4>
                <p className="text-muted-foreground">
                  If someone collapses, tap their shoulder and ask if they're OK. If there's no response, call 911 immediately and send someone to get an AED if available.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Step 2: Turn on the AED</h4>
                <p className="text-muted-foreground">
                  Open the AED case and follow the visual and/or audio prompts. Most devices turn on automatically when opened, or press the power button.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Step 3: Expose the Person's Chest</h4>
                <p className="text-muted-foreground">
                  Remove or cut through any clothing covering the chest. Ensure the chest is dry. If necessary, quickly shave excessive chest hair where pads will be placed.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Step 4: Attach the Pads</h4>
                <p className="text-muted-foreground">
                  Peel the backing off the pads and place them on the person's bare chest exactly as shown in the diagram on the pads. One pad goes on the upper right side of the chest, the other on the lower left side.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Step 5: Let the AED Analyze</h4>
                <p className="text-muted-foreground">
                  The AED will analyze the person's heart rhythm. Make sure no one is touching the person during analysis. The device will announce "analyzing heart rhythm" and instruct you to stay clear.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Step 6: Deliver a Shock If Advised</h4>
                <p className="text-muted-foreground">
                  If a shock is needed, the AED will announce it. Make sure everyone is clear of the person. Say "Clear!" and ensure no one is touching the person. Press the shock button when prompted.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Step 7: Begin CPR</h4>
                <p className="text-muted-foreground">
                  After the shock, or if no shock is advised, immediately begin CPR starting with chest compressions. The AED may provide timing prompts for compressions.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Step 8: Continue Following AED Prompts</h4>
                <p className="text-muted-foreground">
                  The AED will instruct you to stop CPR after about 2 minutes so it can reanalyze the heart rhythm. Follow all prompts until emergency services arrive.
                </p>
              </div>
            </div>
            
            <div className="mt-6 bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
              <p className="text-amber-800 dark:text-amber-200 font-medium">Special Considerations</p>
              <ul className="list-disc list-inside space-y-1 mt-2 ml-2 text-sm text-amber-700 dark:text-amber-300">
                <li>For children under 8 years old, use pediatric pads if available</li>
                <li>Don't use an AED in water or if the person is lying on a metal surface</li>
                <li>Remove medication patches and wipe the area before applying pads</li>
                <li>Keep the pads clear of implanted devices like pacemakers</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 bg-red-50 dark:bg-red-950/30 p-4 rounded-lg border border-red-200 dark:border-red-800">
            <p className="text-red-800 dark:text-red-200 font-medium">Important Note</p>
            <p className="text-sm mt-1 text-red-700 dark:text-red-300">
              This tutorial is for educational purposes only. For proper training, please take a certified CPR/AED course from organizations like the American Heart Association or Red Cross. In an emergency, always call 911 first.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}