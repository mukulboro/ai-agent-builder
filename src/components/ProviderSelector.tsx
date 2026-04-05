import React from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ProviderInfo {
  name: string;
  color: "default" | "secondary" | "destructive" | "outline" | "ghost" | "link";
}

const PROVIDERS: Record<string, ProviderInfo> = {
  Gemini: { name: "Gemini", color: "default" },
  ChatGPT: { name: "ChatGPT", color: "secondary" },
  Kimi: { name: "Kimi", color: "outline" },
  Claude: { name: "Claude", color: "default" },
  DeepSeek: { name: "DeepSeek", color: "outline" },
};

interface ProvidersSelectorProps {
  selectedProvider: string;
  setSelectedProvider: (id: string) => void;
}

const ProvidersSelector: React.FC<ProvidersSelectorProps> = ({
  selectedProvider,
  setSelectedProvider,
}) => {
  const selectedProviderInfo = selectedProvider
    ? PROVIDERS[selectedProvider]
    : null;

  return (
    <div className="space-y-3">
      <Field className="w-full">
        <FieldLabel className="text-base font-semibold">AI Provider</FieldLabel>
        <FieldDescription>
          Choose the AI model provider for your agent
        </FieldDescription>
        <div className="mt-3">
          <Select
            value={selectedProvider}
            onValueChange={(e) => setSelectedProvider(e)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select an AI provider..." />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {Object.entries(PROVIDERS).map(([key, provider]) => (
                  <SelectItem key={key} value={key}>
                    <span className="font-medium">{provider.name}</span>
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </Field>

      {selectedProviderInfo && (
        <div className="mt-4 p-3 bg-accent/10 rounded-lg border border-accent/30 flex items-center justify-between">
          <span className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">
            Active Provider
          </span>
          <Badge
            variant={selectedProviderInfo.color}
            className="text-xs font-semibold"
          >
            {selectedProviderInfo.name}
          </Badge>
        </div>
      )}
    </div>
  );
};

export default ProvidersSelector;
