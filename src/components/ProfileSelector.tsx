import React from "react";

interface ProfileSelectorProps {
  profiles: { id: string; name: string }[];
  selectedProfile: string;
  setSelectedProfile: React.Dispatch<string>;
}

const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  profiles,
  selectedProfile,
  setSelectedProfile,
}) => {
  return (
    <div>
      <label htmlFor="profile-select" className="block font-bold mb-2">
        Base Profile:
      </label>
      <select
        id="profile-select"
        value={selectedProfile}
        onChange={(e) => {
          setSelectedProfile(e.target.value);
        }}
        className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">-- Select a Profile --</option>
        {profiles.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProfileSelector;
