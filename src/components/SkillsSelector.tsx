import React, { useState } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

  const handleSkillSelect = (skillId: string) => {
    if (skillId && !selectedSkills.includes(skillId)) {
      setSelectedSkills([...selectedSkills, skillId]);
    }
    setSkillsDropdownValue(""); // Reset dropdown
  };

  const selectedSkillObjects = selectedSkills
    .map((id) => skills.find((s) => s.id === id))
    .filter(Boolean) as Skill[];

  const handleRemoveSkill = (skillId: string) => {
    setSelectedSkills(selectedSkills.filter((id) => id !== skillId));
  };

  return (
    <div className="space-y-3">
      <Field className="w-full">
        <FieldLabel className="text-base font-semibold">Skills</FieldLabel>
        <FieldDescription>
          Add capabilities to enhance your agent's abilities
        </FieldDescription>
        <div className="mt-3">
          <Select onValueChange={handleSkillSelect} value={skillsDropdownValue}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Search and add skills..." />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {skills
                  .filter((s) => !selectedSkills.includes(s.id))
                  .map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      <span className="flex items-center gap-2">
                        <span>{s.name}</span>
                        <Badge variant="outline" className="text-xs px-1.5">
                          {s.category}
                        </Badge>
                      </span>
                    </SelectItem>
                  ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </Field>

      {selectedSkillObjects.length > 0 && (
        <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20 space-y-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Selected Skills ({selectedSkillObjects.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedSkillObjects.map((skill) => (
              <div key={skill.id} className="flex items-center gap-2">
                <Badge
                  variant="default"
                  className="text-xs font-medium gap-1 pl-2 pr-1"
                >
                  {skill.name}
                  <button
                    onClick={() => handleRemoveSkill(skill.id)}
                    className="ml-1 hover:opacity-70 transition-opacity text-xs font-bold"
                  >
                    ✕
                  </button>
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsSelector;
