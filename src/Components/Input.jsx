export default function Input({
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  icon,
  LabelName,
  accept
}) {
  return (
    <div className="relative w-full flex flex-col gap-2">
      <label className="block text-sm mb-1 text-white">{LabelName}</label>
      {icon && (
        <span className="absolute left-3 top-11 transform -translate-y-1/2 text-gray-400">
          {icon}
        </span>
      )}
      <input
        type={type}
        name={name}
        value={value}
        accept={accept}
        onChange={onChange}
        placeholder={placeholder}
        className="
            w-full
            bg-[#111]
            border border-[var(--borderColor)]
            rounded-md
            px-3 py-2
            text-white
            placeholder-gray-500
            focus:outline-none
            focus:ring-2 focus:ring-[var(--borderColor)]
            transition
            pl-10
          "
      />
    </div>
  );
}
