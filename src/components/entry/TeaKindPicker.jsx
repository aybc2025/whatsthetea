import { TEA_KINDS } from '../../config/constants.js';

export default function TeaKindPicker({ value, onChange }) {
  return (
    <fieldset className="mb-4">
      <legend className="mb-1.5 text-meta font-semibold text-ink-2">Kind</legend>
      <div className="flex flex-wrap gap-2">
        {TEA_KINDS.map((k) => (
          <label key={k.id} className="cursor-pointer">
            <input type="radio" name="kind" value={k.id} checked={value === k.id}
              onChange={() => onChange(k.id)} className="peer sr-only" />
            <span className="press inline-flex min-h-11 items-center rounded-full border border-line px-3.5 text-body peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-matcha">
              {k.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
