import { redirect } from "next/navigation";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ index?: string[] }>;
}) {
  const { index } = await params;
  if (!index?.length) {
    redirect("/admin/index.html");
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-50">
      <div className="text-center max-w-md px-6">
        <h1 className="text-2xl font-bold text-zinc-900 mb-3">Admin not ready</h1>
        <p className="text-zinc-500">
          Run <code className="bg-zinc-100 px-1 rounded text-sm">npm run build</code> or{" "}
          <code className="bg-zinc-100 px-1 rounded text-sm">npm run cms</code> to generate the admin.
        </p>
      </div>
    </div>
  );
}
