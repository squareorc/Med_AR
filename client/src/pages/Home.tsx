import { useState, useRef } from "react";
import Header from "@/components/Header";
import InputOptions from "@/components/InputOptions";
import CameraInterface from "@/components/CameraInterface";
import ImagePreview from "@/components/ImagePreview";
import MedicineInfo from "@/components/MedicineInfo";
import ChatInterface from "@/components/ChatInterface";
import Footer from "@/components/Footer";
import ErrorModal from "@/components/ErrorModal";
import { processImage } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

enum Step {
  INPUT,
  CAMERA,
  PREVIEW,
  CHAT
}

export default function Home() {
  const [step, setStep] = useState<Step>(Step.INPUT);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [medicineName, setMedicineName] = useState<string>("");
  const [medicineDescription, setMedicineDescription] = useState<string>("");
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Camera handling
  const handleOpenCamera = () => {
    setStep(Step.CAMERA);
  };

  const handleCloseCamera = () => {
    setStep(Step.INPUT);
  };

  const handleCapture = (imageSrc: string) => {
    setImageUrl(imageSrc);
    setStep(Step.PREVIEW);
  };

  // File upload handling
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check if file is an image
    if (!file.type.match('image.*')) {
      setError("Please select an image file");
      return;
    }

    // Check file size (limit to 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size should be less than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImageUrl(result);
      setStep(Step.PREVIEW);
    };
    reader.readAsDataURL(file);
  };

  // Image processing
  const handleProcessImage = async () => {
    setIsProcessing(true);
    
    try {
      const result = await processImage(imageUrl);
      
      setMedicineName(result.medicineName);
      setMedicineDescription(result.description);
      setConversationId(result.conversationId);
      setStep(Step.CHAT);
      
      toast({
        title: "Medicine Identified",
        description: `Successfully identified ${result.medicineName}`,
      });
    } catch (err) {
      console.error("Failed to process image:", err);
      setError(err instanceof Error ? err.message : "Failed to process image");
    } finally {
      setIsProcessing(false);
    }
  };

  // Cancel preview
  const handleCancelPreview = () => {
    setImageUrl("");
    setStep(Step.INPUT);
    
    // Clear the file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Error handling
  const handleCloseError = () => {
    setError(null);
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <Header />
      
      <main>
        {step === Step.INPUT && (
          <InputOptions 
            onOpenCamera={handleOpenCamera} 
            onUploadClick={handleUploadClick} 
          />
        )}
        
        {step === Step.CAMERA && (
          <CameraInterface 
            onClose={handleCloseCamera} 
            onCapture={handleCapture} 
          />
        )}
        
        {step === Step.PREVIEW && (
          <ImagePreview 
            imageUrl={imageUrl} 
            onCancel={handleCancelPreview} 
            onProcess={handleProcessImage} 
            isProcessing={isProcessing} 
          />
        )}
        
        {step === Step.CHAT && (
          <>
            <MedicineInfo 
              medicineName={medicineName} 
              medicineDescription={medicineDescription} 
            />
            
            <ChatInterface 
              medicineName={medicineName} 
              conversationId={conversationId as number} 
            />
          </>
        )}
        
        {/* Hidden file input for image upload */}
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />
      </main>
      
      <Footer />
      
      <ErrorModal 
        message={error || ""} 
        isOpen={!!error} 
        onClose={handleCloseError} 
      />
    </div>
  );
}
