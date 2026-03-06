import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import LogoutButton from "./logout-button";
import Transacoes from "./transacoes";

export default async function Dashboard() {
  const session = await getServerSession();

  if (!session) {
    redirect("/login");
  }

  const userId = session.user?.email as string;

  return (
    <div className="p-10">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">FinanceIA</h1>

        <div className="flex items-center gap-4">
          <span>Olá, {session.user?.name}</span>
          <LogoutButton />
        </div>
      </div>

      <button className="mt-10 bg-black text-white px-4 py-2 rounded-lg">
        + Adicionar gasto
      </button>

      {/* LISTA DINÂMICA */}
      <Transacoes userId={userId} />
    </div>
  );
}