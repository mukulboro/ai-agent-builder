import React from "react";

interface ProfileSelectorProps {
  skills: Skill[];
  handleSkillSelect: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const SkillsSelector: React.FC<ProfileSelectorProps> = ({
  skills,
  handleSkillSelect,
}) => {
  return (
    <div>
      <label
        htmlFor="skill-select"
        style={{
          display: "block",
          fontWeight: "bold",
          marginBottom: "0.5rem",
        }}
      >
        Add Skill:
      </label>
      <select
        id="skill-select"
        onChange={handleSkillSelect}
        defaultValue=""
        style={{ width: "100%", padding: "0.5rem" }}
      >
        <option value="" disabled>
          -- Select a Skill to Add --
        </option>
        {skills.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name} ({s.category})
          </option>
        ))}
      </select>
    </div>
  );
};

export default SkillsSelector;
