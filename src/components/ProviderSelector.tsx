import React from "react";

interface ProvidersSelectorProps {
  selectedProvider: string;
  setSelectedProvider: (id: string) => void;
}

const ProvidersSelector: React.FC<ProvidersSelectorProps> = ({
  selectedProvider,
  setSelectedProvider,
}) => {
  return (
    <div>
      <label
        htmlFor="provider-select"
        style={{
          display: "block",
          fontWeight: "bold",
          marginBottom: "0.5rem",
        }}
      >
        AI Provider:
      </label>
      <select
        id="provider-select"
        value={selectedProvider}
        onChange={(e) => setSelectedProvider(e.target.value)}
        style={{ width: "100%", padding: "0.5rem" }}
      >
        <option value="">-- Select an AI Provider --</option>
        {["Gemini", "ChatGPT", "Kimi", "Claude", "DeepSeek"].map((provider) => (
          <option key={provider} value={provider}>
            {provider}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProvidersSelector;
