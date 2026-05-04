type DoneButtonProps = {
  label?: string;
};

export function DoneButton({ label = "Done" }: DoneButtonProps) {
  return (
    <button className="done-button" type="button">
      {label}
    </button>
  );
}
