import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export default function BurnWoundTutorial() {
  return (
    <div className="space-y-6">
      <div className="aspect-video w-full">
        <iframe
          className="w-full h-full rounded-lg shadow-md"
          src="https://www.youtube.com/embed/ZNWjfe-84Ig"
          title="Burn Wound Treatment Tutorial"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <Card>
        <CardContent className="pt-6">
          <h3 className="text-2xl font-bold mb-4">Burns Treatment Guide</h3>
          
          <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg border border-red-200 dark:border-red-800 mb-6">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
              <p className="text-red-800 dark:text-red-300 font-medium">When to Seek Emergency Medical Care</p>
            </div>
            <ul className="list-disc list-inside text-sm text-red-700 dark:text-red-400 space-y-1 ml-2">
              <li>Burns that cover a large area of the body</li>
              <li>Deep burns or those that appear white, charred, or leathery</li>
              <li>Burns on the face, hands, feet, genitals, or over joints</li>
              <li>Burns from chemicals, electricity, or inhalation</li>
              <li>Burns in infants, children, or elderly people</li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold text-lg">First-Degree (Superficial) Burns</h4>
            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h5 className="font-semibold">Cool the Burn</h5>
                <p className="text-muted-foreground">
                  Hold the burned area under cool (not cold) running water for 10 to 15 minutes or until the pain eases. Do not use ice, as it can damage skin.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h5 className="font-semibold">Protect the Burn</h5>
                <p className="text-muted-foreground">
                  Cover with a sterile, non-adhesive bandage or clean cloth. Avoid fluffy cotton or materials that might shed fibers.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h5 className="font-semibold">Pain Relief</h5>
                <p className="text-muted-foreground">
                  Take over-the-counter pain relievers like ibuprofen, naproxen, or acetaminophen as directed.
                </p>
              </div>
            </div>

            <h4 className="font-bold text-lg mt-6">Second-Degree (Partial Thickness) Burns</h4>
            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h5 className="font-semibold">Follow First-Degree Burn Steps</h5>
                <p className="text-muted-foreground">
                  Cool the burn and protect it as described above.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h5 className="font-semibold">Do Not Break Blisters</h5>
                <p className="text-muted-foreground">
                  Leave blisters intact as they protect against infection. If they break, clean the area with water and gentle soap.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h5 className="font-semibold">Apply Antibiotic Ointment</h5>
                <p className="text-muted-foreground">
                  After the burn has cooled, apply a thin layer of antibiotic ointment before bandaging.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h5 className="font-semibold">Change Dressing Regularly</h5>
                <p className="text-muted-foreground">
                  Change the bandage 1-2 times per day, keeping the area clean.
                </p>
              </div>
            </div>

            <h4 className="font-bold text-lg mt-6">What to Avoid for All Burns</h4>
            <ul className="list-disc list-inside space-y-2 ml-4 text-muted-foreground">
              <li>Do not apply butter, oil, toothpaste, or any home remedies to burns</li>
              <li>Do not use cotton balls or materials that can stick to the burn</li>
              <li>Do not touch the burn with dirty hands or tools</li>
              <li>Do not pop blisters</li>
              <li>Avoid exposing the burn to direct sunlight</li>
            </ul>
          </div>
          
          <div className="mt-6 bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
            <p className="text-amber-800 dark:text-amber-200 font-medium">Important Note</p>
            <p className="text-sm mt-1 text-amber-700 dark:text-amber-300">
              This tutorial is for educational purposes only. For serious burns, always seek immediate medical attention. When in doubt, contact a healthcare professional or call emergency services.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}