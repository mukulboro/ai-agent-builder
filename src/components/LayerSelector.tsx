import React, { useState } from "react";

interface LayerSelectorProps {
  Layers: Layer[];
  selectedLayers: string[];
  setSelectedLayers: React.Dispatch<string[]>;
  refetch: () => void;
}

const LayersSelector: React.FC<LayerSelectorProps> = ({
  Layers,
  selectedLayers,
  setSelectedLayers,
  refetch,
}) => {
  const [layerDropdownValue, setLayerDropdownValue] = useState("");

  const handleLayerSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const layerId = e.target.value;
    if (layerId && !selectedLayers.includes(layerId)) {
      // selectedLayers.push(layerId);
      // setSelectedLayers(selectedLayers);
      // instead of mutating state directly, create a new array
      setSelectedLayers([...selectedLayers, layerId]);
    }
    setLayerDropdownValue(""); // Reset dropdown

    refetch();
  };

  return (
    <div>
      <label
        htmlFor="layer-select"
        style={{
          display: "block",
          fontWeight: "bold",
          marginBottom: "0.5rem",
        }}
      >
        Add Personality Layer:
      </label>
      <select
        id="layer-select"
        onChange={handleLayerSelect}
        value={layerDropdownValue}
        style={{ width: "100%", padding: "0.5rem" }}
      >
        <option value="" disabled>
          -- Select a Layer to Add --
        </option>
        {Layers.map((l) => (
          <option key={l.id} value={l.id}>
            {l.name} ({l.type})
          </option>
        ))}
      </select>
    </div>
  );
};

export default LayersSelector;
