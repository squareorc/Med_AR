import { Camera, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface InputOptionsProps {
  onOpenCamera: () => void;
  onUploadClick: () => void;
}

export default function InputOptions({ onOpenCamera, onUploadClick }: InputOptionsProps) {
  return (
    <div className="grid md:grid-cols-2 gap-4 mb-6">
      <Card className="hover:border-primary/50 transition-all cursor-pointer group">
        <CardContent className="p-6">
          <div className="flex items-center mb-4">
            <Camera className="h-6 w-6 text-primary group-hover:text-primary-600" />
            <h2 className="text-xl font-medium ml-2">Take a Photo</h2>
          </div>
          <p className="text-muted-foreground">
            Use your camera to scan the medicine packaging or label directly.
          </p>
          <Button onClick={onOpenCamera} className="mt-4" size="lg">
            <Camera className="mr-2 h-4 w-4" />
            Open Camera
          </Button>
        </CardContent>
      </Card>

      <Card className="hover:border-primary/50 transition-all cursor-pointer group">
        <CardContent className="p-6">
          <div className="flex items-center mb-4">
            <Upload className="h-6 w-6 text-primary group-hover:text-primary-600" />
            <h2 className="text-xl font-medium ml-2">Upload an Image</h2>
          </div>
          <p className="text-muted-foreground">
            Upload an existing photo of your medicine from your device.
          </p>
          <Button onClick={onUploadClick} className="mt-4" size="lg">
            <Upload className="mr-2 h-4 w-4" />
            Choose File
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
