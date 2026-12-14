import type { ReactNode } from "react";

type FieldProps = {
  label: string;
  /** Id of the control inside. Its `aria-describedby` is `<id>-note`. */
  htmlFor: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

/** Label, control, and below it the error or else the hint. */
export default function Field({
  label,
  htmlFor,
  hint,
  error,
  required,
  className = "",
  children,
}: FieldProps) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        {label}
        {required && (
          <span aria-hidden className="text-accent">
            {" *"}
          </span>
        )}
      </label>
      {children}
      {(error || hint) && (
        <p
          id={`${htmlFor}-note`}
          className={`mt-1.5 text-[13px] ${error ? "text-danger" : "text-muted"}`}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}
