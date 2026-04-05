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
      <label htmlFor="provider-select" className="block font-bold mb-2">
        AI Provider:
      </label>
      <select
        id="provider-select"
        value={selectedProvider}
        onChange={(e) => setSelectedProvider(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
