import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

export async function POST(req: Request) {
  try {
    const session = await getServerSession();

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "Não autorizado" },
        { status: 401 }
      );
    }

    const body = await req.json();

    const transacao = await prisma.transacao.create({
      data: {
        userId: session.user.email, // 🔥 usuário real
        mes: body.mes,
        data: new Date(body.data),
        tipo: body.tipo,
        categoria: body.categoria,
        descricao: body.descricao,
        valor: Number(body.valor),
      },
    });

    return NextResponse.json(transacao);
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      { error: "Erro ao criar transação", details: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "userId obrigatório" },
        { status: 400 }
      );
    }

    const transacoes = await prisma.transacao.findMany({
      where: {
        userId,
      },
      orderBy: {
        data: "desc",
      },
    });

    return NextResponse.json(transacoes);
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Erro ao buscar transações",
        details: error.message,
      },
      { status: 500 }
    );
  }
}