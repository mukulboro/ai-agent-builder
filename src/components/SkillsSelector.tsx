import React, { useState } from "react";

interface SkillsSelectorProps {
  skills: Skill[];
  selectedSkills: string[];
  setSelectedSkills: React.Dispatch<string[]>;
}

const SkillsSelector: React.FC<SkillsSelectorProps> = ({
  skills,
  selectedSkills,
  setSelectedSkills,
}) => {
  const [skillsDropdownValue, setSkillsDropdownValue] = useState("");

  const handleSkillSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const skillId = e.target.value;
    if (skillId && !selectedSkills.includes(skillId)) {
      setSelectedSkills([...selectedSkills, skillId]);
    }
    setSkillsDropdownValue(""); // Reset dropdown
  };
  return (
    <div>
      <label htmlFor="skill-select" className="block font-bold mb-2">
        Add Skill:
      </label>
      <select
        id="skill-select"
        onChange={handleSkillSelect}
        value={skillsDropdownValue}
        className="w-full p-2 border border-gray-300 rounded"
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
