export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-[30rem]  flex mx-auto flex-col gap-12 items-start">
      {children}
    </div>
  );
}
