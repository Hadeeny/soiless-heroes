export type Message = String;

export function FormMessage({ message }: { message: Message }) {
  return (
    <div className="flex flex-col gap-2 w-full max-w-md text-red-400 text-sm">
      {message}
    </div>
  );
}
