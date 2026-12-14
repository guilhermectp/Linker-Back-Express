import { OrdemServicoTipo, OrdemServicoStatus } from "@prisma/client";
import * as z from "zod";

export const supportCreateSchema = z.object({
  idPontoConexao: z.string().min(1, "O ponto de conexão é obrigatório"),
  tipoServico: z.enum(OrdemServicoTipo, "O tipo de serviço é obrigatório"),
  dataAgendada: z.coerce.date("A data agendada é obrigatória"),
  observacao: z.string().trim().max(500, "Máximo de 500 caracteres").optional(),
});

export const supportUpdateSchema = z
  .object({
    tipoServico: z.enum(OrdemServicoTipo),
    status: z.enum(OrdemServicoStatus),
    dataAgendada: z.coerce.date(),
    observacao: z.string().trim().max(500, "Máximo de 500 caracteres"),
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Informe ao menos um campo para atualizar.",
  });

export type TSupportCreate = z.infer<typeof supportCreateSchema>;
export type TSupportUpdate = z.infer<typeof supportUpdateSchema>;
