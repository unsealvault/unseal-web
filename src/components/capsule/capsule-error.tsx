interface CapsuleErrorProps {
  message: string | null;
}

export function CapsuleError({ message }: CapsuleErrorProps) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="p-3 bg-red-500/10 border border-red-500/25 text-red-700 dark:border-red-500/20 dark:text-red-400 text-xs rounded-lg font-mono"
    >
      {message}
    </div>
  );
}