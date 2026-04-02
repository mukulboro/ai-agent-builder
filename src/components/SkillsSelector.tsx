import React, { useState } from "react";

interface SkillsSelectorProps {
  skills: Skill[];
  selectedSkills: string[];
  setSelectedSkills: React.Dispatch<string[]>;
  refetch: () => void;
}

const SkillsSelector: React.FC<SkillsSelectorProps> = ({
  skills,
  selectedSkills,
  setSelectedSkills,
  refetch,
}) => {
  const [skillsDropdownValue, setSkillsDropdownValue] = useState("");

  const handleSkillSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const skillId = e.target.value;
    if (skillId && !selectedSkills.includes(skillId)) {
      setSelectedSkills([...selectedSkills, skillId]);
    }
    setSkillsDropdownValue(""); // Reset dropdown

    refetch();
  };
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
        value={skillsDropdownValue}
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
