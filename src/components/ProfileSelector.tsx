import React from "react";

interface ProfileSelectorProps {
  profiles: { id: string; name: string }[];
  selectedProfile: string;
  setSelectedProfile: React.Dispatch<string>;
  refetch: () => void;
}

const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  profiles,
  selectedProfile,
  setSelectedProfile,
  refetch,
}) => {
  return (
    <div>
      <label
        htmlFor="profile-select"
        style={{ display: "block", fontWeight: "bold", marginBottom: "0.5rem" }}
      >
        Base Profile:
      </label>
      <select
        id="profile-select"
        value={selectedProfile}
        onChange={(e) => {
          setSelectedProfile(e.target.value);
          refetch();
        }}
        style={{ width: "100%", padding: "0.5rem" }}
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
