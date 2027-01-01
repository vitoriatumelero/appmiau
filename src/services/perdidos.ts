import type { EspeciePerdido, PerdidoDoc, SituacaoPerdido, UserDoc } from "@/models";
import { normalizarWhatsapp } from "@/lib/ong/contato";
import type { PerdidoInput } from "@/lib/validation/perdido";
import { COLLECTIONS, excluirDocumento, listarColecao, listarPorCampo, novoIdDocumento, salvarDocumento } from "./db";

/** Gera o identificador do aviso antes de salvar, para a foto poder usar o mesmo nome. */
export const gerarIdPerdido = () => novoIdDocumento(COLLECTIONS.perdidos);

/** Limpa os campos do formulário e publica o aviso no mural, com o nome de quem publicou. */
export function publicarPerdido(autor: Pick<UserDoc, "uid" | "nome">, id: string, dados: PerdidoInput, fotoUrl?: string) {
  const nome = dados.nome.trim().replace(/\s+/g, " ");
  const aviso: PerdidoDoc = {
    id,
    autorUid: autor.uid,
    autorNome: autor.nome,
    situacao: dados.situacao as SituacaoPerdido,
    especie: dados.especie as EspeciePerdido,
    descricao: dados.descricao.trim(),
    bairro: dados.bairro.trim().replace(/\s+/g, " "),
    contato: normalizarWhatsapp(dados.contato),
    criadoEm: Date.now(),
    ...(nome ? { nome } : {}),
    ...(dados.data ? { data: dados.data } : {}),
    ...(fotoUrl ? { fotoUrl } : {}),
  };
  return salvarDocumento(COLLECTIONS.perdidos, id, aviso).then(() => aviso);
}

/** Todos os avisos do mural (a ordem fica por conta da tela). */
export const listarPerdidos = () => listarColecao<PerdidoDoc>(COLLECTIONS.perdidos);

/** Só os avisos de uma pessoa. */
export const listarPerdidosDoAutor = (autorUid: string) => listarPorCampo<PerdidoDoc>(COLLECTIONS.perdidos, "autorUid", autorUid);

/** Marca que o animal voltou para casa ou achou a família. */
export const marcarPerdidoResolvido = (id: string) => salvarDocumento(COLLECTIONS.perdidos, id, { resolvido: true });

/** Tira o aviso do mural. */
export const removerPerdido = (id: string) => excluirDocumento(COLLECTIONS.perdidos, id);
