import type { CampanhaDoc, OngDoc, TipoCampanha } from "@/models";
import type { CampanhaInput } from "@/lib/validation/campanha";
import { COLLECTIONS, excluirDocumento, listarColecao, listarPorCampo, novoIdDocumento, salvarDocumento } from "./db";

/** Gera o identificador da campanha antes de salvar, para a foto poder usar o mesmo nome. */
export const gerarIdCampanha = () => novoIdDocumento(COLLECTIONS.campanhas);

/** Limpa os campos do formulário e publica a campanha no mural, com o nome da ONG que publicou. */
export function publicarCampanha(ong: Pick<OngDoc, "uid" | "nome">, id: string, dados: CampanhaInput, fotoUrl?: string) {
  const data = dados.data.trim();
  const horario = dados.horario.trim();
  const campanha: CampanhaDoc = {
    id,
    ongUid: ong.uid,
    ongNome: ong.nome,
    tipo: dados.tipo as TipoCampanha,
    titulo: dados.titulo.trim().replace(/\s+/g, " "),
    descricao: dados.descricao.trim(),
    local: dados.local.trim(),
    criadoEm: Date.now(),
    ...(data ? { data } : {}),
    ...(data && horario ? { horario } : {}),
    ...(fotoUrl ? { fotoUrl } : {}),
  };
  return salvarDocumento(COLLECTIONS.campanhas, id, campanha).then(() => campanha);
}

/** Todas as campanhas publicadas, de qualquer ONG (a ordem fica por conta do mural). */
export const listarCampanhas = () => listarColecao<CampanhaDoc>(COLLECTIONS.campanhas);

/** Só as campanhas de uma ONG. */
export const listarCampanhasDaOng = (ongUid: string) => listarPorCampo<CampanhaDoc>(COLLECTIONS.campanhas, "ongUid", ongUid);

/** Tira a campanha do mural. */
export const removerCampanha = (id: string) => excluirDocumento(COLLECTIONS.campanhas, id);
