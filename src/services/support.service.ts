// services/support.service.ts
import { connectionPointRepository } from "../repository/connectionPoint.repository";
import { supportRepository } from "../repository/support.repository";
import { TSupportCreate, TSupportUpdate } from "../schema/support.schema";
import {
  serviceError,
  ServiceErrorCode,
  serviceSuccess,
} from "../utils/send-response";

const NOT_FOUND_MSG = "Ordem de serviço não encontrada.";

export const supportService = {
  getAll: async () => {
    return serviceSuccess(await supportRepository.getAll());
  },

  getById: async (id: string) => {
    const ordem = await supportRepository.getById(id);

    if (!ordem) return serviceError(ServiceErrorCode.NOT_FOUND, NOT_FOUND_MSG);

    return serviceSuccess(ordem);
  },

  create: async (data: TSupportCreate) => {
    const ponto = await connectionPointRepository.getById(data.idPontoConexao);

    if (!ponto)
      return serviceError(
        ServiceErrorCode.NOT_FOUND,
        "Ponto de conexão não encontrado.",
      );

    const ordem = await supportRepository.create(data);

    return serviceSuccess({
      message: "Ordem de serviço criada.",
      ordemServico: ordem,
    });
  },

  update: async (id: string, data: TSupportUpdate) => {
    const existing = await supportRepository.getById(id);

    if (!existing)
      return serviceError(ServiceErrorCode.NOT_FOUND, NOT_FOUND_MSG);

    if (existing.status !== "AGENDADA")
      return serviceError(
        ServiceErrorCode.BAD_REQUEST,
        "Só é possível editar ordens de serviço agendadas.",
      );

    const ordem = await supportRepository.update(id, data);

    return serviceSuccess({
      message: "Ordem de serviço atualizada.",
      ordemServico: ordem,
    });
  },

  delete: async (id: string) => {
    const existing = await supportRepository.getById(id);

    if (!existing)
      return serviceError(ServiceErrorCode.NOT_FOUND, NOT_FOUND_MSG);

    await supportRepository.delete(id);

    return serviceSuccess({ message: "Ordem de serviço excluída." });
  },
};
