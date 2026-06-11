const fieldClass =
  "peer h-14 w-full rounded-xl border border-cyan-500/25 bg-transparent px-4 py-3.5 text-white outline-none transition placeholder-transparent focus:border-cyan-400 focus:pb-2.5 focus:pt-5 focus:ring-1 focus:ring-cyan-400/30 [&:not(:placeholder-shown)]:pb-2.5 [&:not(:placeholder-shown)]:pt-5";

const textareaClass =
  "peer min-h-[9rem] w-full rounded-xl border border-cyan-500/25 bg-transparent px-4 pb-3 pt-10 text-white outline-none transition placeholder-transparent focus:border-cyan-400 focus:pb-3 focus:pt-5 focus:ring-1 focus:ring-cyan-400/30 [&:not(:placeholder-shown)]:pb-3 [&:not(:placeholder-shown)]:pt-5 resize-none";

const labelClass =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 origin-left text-sm text-cyan-200/60 transition-all duration-200 peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:scale-[0.85] peer-focus:bg-[#12333b] peer-focus:px-1.5 peer-focus:text-cyan-400 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:-translate-y-1/2 peer-[:not(:placeholder-shown)]:scale-[0.85] peer-[:not(:placeholder-shown)]:bg-[#0a0e12] peer-[:not(:placeholder-shown)]:px-1.5 peer-[:not(:placeholder-shown)]:text-cyan-300";

const textareaLabelClass =
  "pointer-events-none absolute left-4 top-4 origin-left text-sm text-cyan-200/60 transition-all duration-200 peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:scale-[0.85] peer-focus:bg-[#12333b] peer-focus:px-1.5 peer-focus:text-cyan-400 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:-translate-y-1/2 peer-[:not(:placeholder-shown)]:scale-[0.85] peer-[:not(:placeholder-shown)]:bg-[#0a0e12] peer-[:not(:placeholder-shown)]:px-1.5 peer-[:not(:placeholder-shown)]:text-cyan-300";

type FloatingInputProps = {
  id: string;
  label: string;
  type?: "text" | "email";
};

export function FloatingInput({ id, label, type = "text" }: FloatingInputProps) {
  return (
    <div className="relative">
      <input
        id={id}
        name={id}
        type={type}
        placeholder=" "
        className={fieldClass}
      />
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
    </div>
  );
}

export function FloatingTextarea({
  id,
  label,
  rows = 6,
}: {
  id: string;
  label: string;
  rows?: number;
}) {
  return (
    <div className="relative">
      <textarea
        id={id}
        name={id}
        rows={rows}
        placeholder=" "
        className={textareaClass}
      />
      <label htmlFor={id} className={textareaLabelClass}>
        {label}
      </label>
    </div>
  );
}

export { FloatingSelect } from "@/components/contact/floating-select";
