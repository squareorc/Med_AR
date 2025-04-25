import { X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ImagePreviewProps {
  imageUrl: string;
  onCancel: () => void;
  onProcess: () => void;
  isProcessing: boolean;
}

export default function ImagePreview({ 
  imageUrl, 
  onCancel, 
  onProcess, 
  isProcessing 
}: ImagePreviewProps) {
  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-medium">Image Preview</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onCancel}
            disabled={isProcessing}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="text-center">
          <img 
            src={imageUrl} 
            alt="Medicine image preview" 
            className="max-h-64 max-w-full mx-auto rounded-lg border border-border"
          />
          
          {isProcessing && (
            <div className="mt-4">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-100"></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-200"></div>
              </div>
              <p className="text-muted-foreground mt-2">
                Processing image and extracting medicine information...
              </p>
            </div>
          )}
          
          <div className="mt-4 flex justify-center space-x-4">
            <Button 
              onClick={onProcess} 
              disabled={isProcessing}
              size="lg"
            >
              <Search className="mr-2 h-4 w-4" />
              Analyze Medicine
            </Button>
            <Button 
              variant="outline" 
              onClick={onCancel} 
              disabled={isProcessing}
              size="lg"
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
