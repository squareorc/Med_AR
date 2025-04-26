import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Direct imports to avoid path issues
import CPRTutorial from "../components/tutorials/CPRTutorial";
import BurnWoundTutorial from "../components/tutorials/BurnWoundTutorial";
import MeditationGuide from "../components/tutorials/MeditationGuide";
import DefibrillatorTutorial from "../components/tutorials/DefibrillatorTutorial";
import ARTutorial from "../components/tutorials/ARTutorial";

export default function Tutorials() {
  const [activeTab, setActiveTab] = useState("cpr");

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-2 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        Medical Tutorials
      </h1>
      <p className="text-center text-muted-foreground mb-8">
        Important step-by-step guides for medical procedures and mental wellness
      </p>

      <Card className="shadow-lg">
        <CardHeader className="bg-muted/30">
          <CardTitle>Health & Wellness Tutorials</CardTitle>
          <CardDescription>
            Select a tutorial from the tabs below to learn important medical procedures and techniques
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <Tabs defaultValue="cpr" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-5 mb-8">
              <TabsTrigger value="cpr">CPR</TabsTrigger>
              <TabsTrigger value="defibrillator">Defibrillator</TabsTrigger>
              <TabsTrigger value="burn">Burn Treatment</TabsTrigger>
              <TabsTrigger value="meditation">Guided Meditation</TabsTrigger>
              <TabsTrigger value="ar" className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">AR (Beta)</TabsTrigger>
            </TabsList>
            
            <TabsContent value="cpr" className="mt-4">
              <CPRTutorial />
            </TabsContent>
            
            <TabsContent value="defibrillator" className="mt-4">
              <DefibrillatorTutorial />
            </TabsContent>
            
            <TabsContent value="burn" className="mt-4">
              <BurnWoundTutorial />
            </TabsContent>
            
            <TabsContent value="meditation" className="mt-4">
              <MeditationGuide />
            </TabsContent>
            
            <TabsContent value="ar" className="mt-4">
              <ARTutorial />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}