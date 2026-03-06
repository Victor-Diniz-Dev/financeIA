"use client";

import { useEffect, useState } from "react";

type Transacao = {
  id: string;
  categoria: string;
  descricao: string;
  valor: number;
};

export default function Transacoes({ userId }: { userId: string }) {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);

  useEffect(() => {
    async function carregar() {
      const res = await fetch(`/api/transacoes?userId=${userId}`);
      const data = await res.json();
      setTransacoes(data);
    }

    carregar();
  }, [userId]);

  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold mb-4">Últimos gastos</h2>

      {transacoes.length === 0 && (
        <p className="text-gray-500">Nenhum gasto ainda.</p>
      )}

      {transacoes.map((t) => (
        <div
          key={t.id}
          className="flex justify-between border-b py-2"
        >
          <span>
            {t.categoria} — {t.descricao}
          </span>

          <span>R$ {t.valor.toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
}