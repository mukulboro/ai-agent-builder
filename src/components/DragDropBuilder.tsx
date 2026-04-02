import { DndContext, closestCenter, type DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import type { AgentData } from "../types";
import SortableItem from "./SortableItem";

interface Props {
  data: AgentData;
  selectedSkills: string[];
  setSelectedSkills: React.Dispatch<React.SetStateAction<string[]>>;
  selectedLayers: string[];
  setSelectedLayers: React.Dispatch<React.SetStateAction<string[]>>;
}

const SKILL_CATEGORY_STYLES: Record<string, string> = {
  information: "bg-sky-100 text-sky-800 border border-sky-200/80",
  action: "bg-amber-100 text-amber-800 border border-amber-200/80",
};

const LAYER_TYPE_STYLES: Record<string, string> = {
  reasoning: "bg-indigo-100 text-indigo-800 border border-indigo-200/80",
  personality: "bg-rose-100 text-rose-800 border border-rose-200/80",
  context: "bg-emerald-100 text-emerald-800 border border-emerald-200/80",
  formatting: "bg-cyan-100 text-cyan-800 border border-cyan-200/80",
};

export default function DragDropBuilder({
  data,
  selectedSkills,
  setSelectedSkills,
  selectedLayers,
  setSelectedLayers,
}: Props) {
  const totalSelected = selectedSkills.length + selectedLayers.length;

  const getSkillCategoryClass = (category: string) =>
    SKILL_CATEGORY_STYLES[category.toLowerCase()] ||
    "bg-violet-100 text-violet-800 border border-violet-200/80";

  const getLayerTypeClass = (type: string) =>
    LAYER_TYPE_STYLES[type.toLowerCase()] ||
    "bg-slate-100 text-slate-700 border border-slate-200/80";

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    if (selectedSkills.includes(activeId) && selectedSkills.includes(overId)) {
      const oldIndex = selectedSkills.indexOf(activeId);
      const newIndex = selectedSkills.indexOf(overId);
      setSelectedSkills(arrayMove(selectedSkills, oldIndex, newIndex));
    }

    if (selectedLayers.includes(activeId) && selectedLayers.includes(overId)) {
      const oldIndex = selectedLayers.indexOf(activeId);
      const newIndex = selectedLayers.indexOf(overId);
      setSelectedLayers(arrayMove(selectedLayers, oldIndex, newIndex));
    }
  };

  const toggleSkill = (id: string) => {
    setSelectedSkills((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleLayer = (id: string) => {
    setSelectedLayers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const clearAllSelections = () => {
    setSelectedSkills([]);
    setSelectedLayers([]);
  };

  return (
    <div className="grid gap-6">
      <div className="panel p-5 md:p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Capability Library
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Select capabilities using checkboxes.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            {data.skills.length + data.layers.length} total
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <h4 className="section-title">Available Skills</h4>
            <div className="space-y-2.5">
              {data.skills.map((skill) => {
                const checked = selectedSkills.includes(skill.id);
                return (
                  <label
                    key={skill.id}
                    className="group flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200/80 bg-white px-3 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSkill(skill.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-2 focus:ring-teal-200"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-medium text-slate-900">
                          {skill.name}
                        </p>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${getSkillCategoryClass(skill.category)}`}
                        >
                          {skill.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {skill.description}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="mt-5 md:mt-0">
            <h4 className="section-title">Available Layers</h4>
            <div className="space-y-2.5">
              {data.layers.map((layer) => {
                const checked = selectedLayers.includes(layer.id);
                return (
                  <label
                    key={layer.id}
                    className="group flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200/80 bg-white px-3 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-md"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleLayer(layer.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-2 focus:ring-cyan-200"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-medium text-slate-900">
                          {layer.name}
                        </p>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${getLayerTypeClass(layer.type)}`}
                        >
                          {layer.type}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {layer.description}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="panel p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Selected Configuration
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Drag items to sort priority.
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              {totalSelected} attached
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
              <h4 className="section-title mb-2">Selected Skills</h4>
              <SortableContext
                items={selectedSkills}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-2.5">
                  {selectedSkills.map((id) => {
                    const skill = data.skills.find((s) => s.id === id);
                    return (
                      <SortableItem key={id} id={id}>
                        <div>
                          <p className="font-medium text-slate-900">
                            {skill?.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            Drag to reorder skill priority
                          </p>
                        </div>
                      </SortableItem>
                    );
                  })}
                  {selectedSkills.length === 0 && (
                    <div className="empty-state">
                      Choose skills from the library to define what your agent
                      can do.
                    </div>
                  )}
                </div>
              </SortableContext>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
              <h4 className="section-title mb-2">Selected Layers</h4>
              <SortableContext
                items={selectedLayers}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-2.5">
                  {selectedLayers.map((id) => {
                    const layer = data.layers.find((l) => l.id === id);
                    return (
                      <SortableItem key={id} id={id}>
                        <div>
                          <p className="font-medium text-slate-900">
                            {layer?.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            Drag to reorder behavior priority
                          </p>
                        </div>
                      </SortableItem>
                    );
                  })}
                  {selectedLayers.length === 0 && (
                    <div className="empty-state">
                      Add layers to control behavior, format, and reasoning
                      style.
                    </div>
                  )}
                </div>
              </SortableContext>
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={clearAllSelections}
              className="btn-secondary"
            >
              Clear Selection
            </button>
          </div>
        </div>
      </DndContext>
    </div>
  );
}
