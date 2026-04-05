import React, { useState } from "react";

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

  const handleLayerSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const layerId = e.target.value;
    if (layerId && !selectedLayers.includes(layerId)) {
      // selectedLayers.push(layerId);
      // setSelectedLayers(selectedLayers);
      // instead of mutating state directly, create a new array
      setSelectedLayers([...selectedLayers, layerId]);
    }
    setLayerDropdownValue(""); // Reset dropdown
  };

  return (
    <div>
      <label htmlFor="layer-select" className="block font-bold mb-2">
        Add Personality Layer:
      </label>
      <select
        id="layer-select"
        onChange={handleLayerSelect}
        value={layerDropdownValue}
        className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
