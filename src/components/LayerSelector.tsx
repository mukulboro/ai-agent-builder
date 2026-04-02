import React from "react";

interface LayerSelectorProps {
  Layers: Layer[];
  handleLayerselect: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const LayersSelector: React.FC<LayerSelectorProps> = ({
  Layers,
  handleLayerselect,
}) => {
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
        onChange={handleLayerselect}
        defaultValue=""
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
