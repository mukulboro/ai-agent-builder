import React from "react";

const SectionHeading: React.FC<{ num: string; label: string }> = ({
  num,
  label,
}) => {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="text-[10px] text-slate-600 tracking-widest uppercase tabular-nums">
        {num}
      </span>
      <h2 className="text-[10px] font-semibold tracking-widest uppercase text-slate-400 whitespace-nowrap">
        {label}
      </h2>
      <div className="flex-1 border-t border-slate-800" />
    </div>
  );
};

export default SectionHeading;
