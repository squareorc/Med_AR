import { Pill } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface MedicineInfoProps {
  medicineName: string;
  medicineDescription: string;
}

export default function MedicineInfo({ 
  medicineName, 
  medicineDescription 
}: MedicineInfoProps) {
  return (
    <Card className="mb-6 border-l-4 border-l-green-500">
      <CardContent className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-medium">Medicine Information</h2>
          <Badge variant="outline" className="bg-green-100 text-green-800 hover:bg-green-100">
            Identified
          </Badge>
        </div>
        
        <div className="mb-4">
          <div className="flex items-center text-foreground">
            <Pill className="h-5 w-5 text-green-500 mr-2" />
            <h3 className="text-lg font-medium">{medicineName}</h3>
          </div>
          <p className="text-muted-foreground mt-1">
            {medicineDescription}
          </p>
        </div>
        
        <div className="text-sm text-muted-foreground">
          <p className="mb-1">
            Ask questions about dosage, side effects, usage recommendations, and more.
          </p>
          <p className="text-xs">
            Note: Information provided should be confirmed with a healthcare professional.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
