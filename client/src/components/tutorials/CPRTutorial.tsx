import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function CPRTutorial() {
  return (
    <div className="space-y-6">
      <div className="aspect-video w-full">
        <iframe
          className="w-full h-full rounded-lg shadow-md"
          src="https://www.youtube.com/embed/uT3arOC9ZXc"
          title="CPR Tutorial"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <Card>
        <CardContent className="pt-6">
          <h3 className="text-2xl font-bold mb-4">CPR Step-by-Step Instructions</h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Check Responsiveness</h4>
                <p className="text-muted-foreground">
                  Tap the person's shoulder and shout, "Are you OK?" If no response, call emergency services or ask someone else to do so.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Position the Person</h4>
                <p className="text-muted-foreground">
                  Place the person on their back on a firm, flat surface.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Open the Airway</h4>
                <p className="text-muted-foreground">
                  Tilt the head back slightly by lifting the chin.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Check for Breathing</h4>
                <p className="text-muted-foreground">
                  Look, listen, and feel for breathing for no more than 10 seconds. If the person is not breathing or only gasping, begin CPR.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Begin Chest Compressions</h4>
                <p className="text-muted-foreground">
                  Place the heel of one hand on the center of the chest (on the lower half of the breastbone). Put your other hand on top of the first with fingers interlaced. Position your shoulders directly over your hands.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Perform Compressions</h4>
                <p className="text-muted-foreground">
                  Push hard and fast at a rate of 100-120 compressions per minute. Allow the chest to completely recoil after each compression. Try to minimize interruptions in compressions.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Provide Rescue Breaths (if trained)</h4>
                <p className="text-muted-foreground">
                  After 30 compressions, give 2 rescue breaths, each lasting about 1 second and making the chest rise. Continue cycles of 30 compressions and 2 breaths.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Continue CPR</h4>
                <p className="text-muted-foreground">
                  Continue until emergency medical services arrive, the person shows signs of life, or you're too exhausted to continue.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
            <p className="text-amber-800 dark:text-amber-200 font-medium">Important Note</p>
            <p className="text-sm mt-1 text-amber-700 dark:text-amber-300">
              This tutorial is for educational purposes only. Please seek professional CPR certification through recognized organizations like the American Heart Association or Red Cross. In an emergency, call emergency services immediately.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}