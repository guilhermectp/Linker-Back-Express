// repository/support.repository.ts
import { prisma } from "../config/prisma";
import { OrdemServico } from "@prisma/client";
import { TSupportCreate, TSupportUpdate } from "../schema/support.schema";

export const supportRepository = {
  getAll: async (): Promise<OrdemServico[]> => {
    return await prisma.ordemServico.findMany({
      include: { pontoConexao: true },
      orderBy: { dataAgendada: "asc" },
    });
  },

  getById: async (id: string): Promise<OrdemServico | null> => {
    return await prisma.ordemServico.findUnique({
      where: { id },
      include: { pontoConexao: true },
    });
  },

  create: async (data: TSupportCreate): Promise<OrdemServico> => {
    return await prisma.ordemServico.create({
      data: {
        tipo: data.tipoServico,
        dataAgendada: data.dataAgendada,
        observacao: data.observacao,
        pontoConexaoId: data.idPontoConexao,
      },
    });
  },

  update: async (id: string, data: TSupportUpdate): Promise<OrdemServico> => {
    return await prisma.ordemServico.update({
      where: { id },
      data: {
        tipo: data.tipoServico,
        status: data.status,
        dataAgendada: data.dataAgendada,
        observacao: data.observacao,
      },
    });
  },

  delete: async (id: string): Promise<OrdemServico> => {
    return await prisma.ordemServico.delete({ where: { id } });
  },
};
