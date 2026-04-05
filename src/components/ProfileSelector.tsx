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
interface ProfileSelectorProps {
  profiles: { id: string; name: string; description?: string }[];
  selectedProfile: string;
  setSelectedProfile: React.Dispatch<string>;
}

const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  profiles,
  selectedProfile,
  setSelectedProfile,
}) => {
  const selectedProfileObj = profiles.find((p) => p.id === selectedProfile);

  const handleProfileselect = (profileId: string) => {
    setSelectedProfile(profileId);
  };

  return (
    <div className="space-y-3">
      <Field className="w-full">
        <FieldLabel className="text-base font-semibold">
          Base Profile
        </FieldLabel>
        <FieldDescription>
          Choose the foundation for your AI agent
        </FieldDescription>
        <div className="mt-3">
          <Select value={selectedProfile} onValueChange={handleProfileselect}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a profile..." />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {profiles.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    <span className="flex items-center gap-2">{p.name}</span>
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </Field>

      {selectedProfileObj && (
        <div className="mt-4 p-3 bg-secondary/30 rounded-lg border border-secondary/50 space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="text-xs font-medium">
              {selectedProfileObj.name}
            </Badge>
          </div>
          {selectedProfileObj.description && (
            <p className="text-xs text-muted-foreground leading-relaxed">
              {selectedProfileObj.description}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ProfileSelector;
