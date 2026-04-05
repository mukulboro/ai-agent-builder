import React, { useState } from "react";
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
interface LayerSelectorProps {
  Layers: Layer[];
  selectedLayers: string[];
  setSelectedLayers: React.Dispatch<string[]>;
}

const LayersSelector: React.FC<LayerSelectorProps> = ({
  Layers,
  selectedLayers,
  setSelectedLayers,
}) => {
  const [layerDropdownValue, setLayerDropdownValue] = useState("");

  const handleLayerSelect = (layerId: string) => {
    if (layerId && !selectedLayers.includes(layerId)) {
      setSelectedLayers([...selectedLayers, layerId]);
    }
    setLayerDropdownValue("");
  };

  const selectedLayerObjects = selectedLayers
    .map((id) => Layers.find((l) => l.id === id))
    .filter(Boolean) as Layer[];

  const handleRemoveLayer = (layerId: string) => {
    setSelectedLayers(selectedLayers.filter((id) => id !== layerId));
  };

  const getTypeColor = (
    type: string,
  ): "default" | "secondary" | "destructive" | "outline" | "ghost" | "link" => {
    const typeColorMap: Record<
      string,
      "default" | "secondary" | "destructive" | "outline" | "ghost" | "link"
    > = {
      personality: "secondary",
      behavior: "outline",
      communication: "default",
      default: "outline",
    };
    return typeColorMap[type.toLowerCase()] || "outline";
  };

  return (
    <div className="space-y-2">
      <Field className="w-full">
        <FieldLabel className="text-base font-semibold">
          Personality Layers
        </FieldLabel>
        <FieldDescription>
          Build personality depth with layered traits
        </FieldDescription>
        <div className="mt-3">
          <Select onValueChange={handleLayerSelect} value={layerDropdownValue}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Search and add layers..." />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {Layers.filter((l) => !selectedLayers.includes(l.id)).map(
                  (l) => (
                    <SelectItem key={l.id} value={l.id}>
                      <span className="flex items-center gap-2">
                        <span>{l.name}</span>
                        <Badge variant="outline" className="text-xs px-1.5">
                          {l.type}
                        </Badge>
                      </span>
                    </SelectItem>
                  ),
                )}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </Field>

      {selectedLayerObjects.length > 0 && (
        <div className="mt-4 p-3 bg-purple/5 rounded-lg border border-purple/20 space-y-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Selected Layers ({selectedLayerObjects.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedLayerObjects.map((layer) => (
              <div key={layer.id} className="group">
                <Badge
                  variant={getTypeColor(layer.type)}
                  className="text-xs font-medium gap-1 pl-2 pr-1"
                >
                  {layer.name}
                  <button
                    onClick={() => handleRemoveLayer(layer.id)}
                    className="ml-1 hover:opacity-70 transition-opacity text-xs font-bold"
                  >
                    ✕
                  </button>
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LayersSelector;
