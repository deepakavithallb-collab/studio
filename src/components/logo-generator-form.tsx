"use client";

import { useState, useTransition } from "react";
import { handleGenerateLogo } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const paddyPlantStyles = [
  "Minimalist",
  "Geometric",
  "Abstract",
  "Traditional Kolam",
];
const interfaceStyles = [
  "Sleek UI/UX",
  "Holographic",
  "Pixelated",
  "Circuit Board",
];

interface LogoGeneratorFormProps {
  onLogoGenerated: (logoDataUri: string) => void;
  setIsLoading: (isLoading: boolean) => void;
}

export function LogoGeneratorForm({
  onLogoGenerated,
  setIsLoading,
}: LogoGeneratorFormProps) {
  const [paddyPlantStyle, setPaddyPlantStyle] = useState("");
  const [interfaceStyle, setInterfaceStyle] = useState("");
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!paddyPlantStyle || !interfaceStyle) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please select a style for both options.",
      });
      return;
    }

    setIsLoading(true);
    startTransition(async () => {
      const formData = new FormData();
      formData.append("paddyPlantStyle", paddyPlantStyle);
      formData.append("interfaceStyle", interfaceStyle);

      const result = await handleGenerateLogo({ message: "" }, formData);

      if (result.message === "success" && result.logoDataUri) {
        onLogoGenerated(result.logoDataUri);
      } else {
        toast({
          variant: "destructive",
          title: "Generation Failed",
          description: result.message,
        });
      }
      setIsLoading(false);
    });
  };

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle>Create Your Logo</CardTitle>
        <CardDescription>
          Select styles to generate a unique logo for Tamil Mann.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="paddyPlantStyle">Paddy Plant Style</Label>
            <Select onValueChange={setPaddyPlantStyle} value={paddyPlantStyle} required>
              <SelectTrigger id="paddyPlantStyle">
                <SelectValue placeholder="Select a style" />
              </SelectTrigger>
              <SelectContent>
                {paddyPlantStyles.map((style) => (
                  <SelectItem key={style} value={style}>
                    {style}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="interfaceStyle">Digital Interface Style</Label>
            <Select onValueChange={setInterfaceStyle} value={interfaceStyle} required>
              <SelectTrigger id="interfaceStyle">
                <SelectValue placeholder="Select a style" />
              </SelectTrigger>
              <SelectContent>
                {interfaceStyles.map((style) => (
                  <SelectItem key={style} value={style}>
                    {style}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Generate Logo
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
