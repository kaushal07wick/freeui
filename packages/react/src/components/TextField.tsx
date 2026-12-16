import { useId, type ComponentProps } from "react";

export type TextFieldProps = Omit<ComponentProps<"input">, "children" | "type"> & { label: string };

export function TextField({ label, id, className = "", ...props }: TextFieldProps) {
  const generatedId = useId();
  return (
    <div className="fu-field">
      <label htmlFor={id ?? generatedId}>{label}</label>
      <input {...props} className={className} id={id ?? generatedId} type="text" />
    </div>
  );
}
