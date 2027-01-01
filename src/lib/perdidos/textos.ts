import type { PerdidoDoc } from "@/models";
import { formatarData } from "@/lib/campanhas/datas";
import { infoDaEspecie } from "./tipos";

/** Resumo de quantos avisos aparecem no mural. */
export function textoQuantidadePerdidos(total: number): string {
  if (total === 0) return "Nenhum aviso por aqui";
  return total === 1 ? "1 aviso para você ajudar" : `${total} avisos para você ajudar`;
}

/** Título do cartão: o nome do animal ou, se não souberem, a espécie. */
export function tituloDoAviso(aviso: Pick<PerdidoDoc, "situacao" | "especie" | "nome">): string {
  const nome = aviso.nome?.trim();
  if (aviso.situacao === "perdido") return nome ? `${nome} está perdido(a)` : `${infoDaEspecie(aviso.especie).label} perdido`;
  return nome ? `Encontramos ${nome}` : `${infoDaEspecie(aviso.especie).label} encontrado`;
}

/** Quando o animal foi visto: "Visto pela última vez sábado, 13 de março". */
export function textoQuandoVisto(aviso: Pick<PerdidoDoc, "situacao" | "data">): string {
  const data = formatarData(aviso.data);
  if (!data) return "Data não informada";
  return aviso.situacao === "perdido" ? `Visto pela última vez ${data}` : `Encontrado ${data}`;
}

/** Mensagem que abre a conversa com quem publicou o aviso. */
export function mensagemDeContato(aviso: Pick<PerdidoDoc, "situacao" | "especie" | "nome" | "bairro">): string {
  const nome = aviso.nome?.trim();
  if (aviso.situacao === "perdido") {
    return `Olá! Vi no MiAu o aviso ${nome ? `d${aviso.especie === "gato" ? "a" : "o"} ${nome}` : "do animal perdido"} no bairro ${aviso.bairro} e quero ajudar. 🐾`;
  }
  return `Olá! Vi no MiAu o aviso do animal encontrado no bairro ${aviso.bairro} e acho que ele pode ser meu. 🐾`;
}

export const AVISO_PERDIDO_PUBLICADO = "Aviso publicado! Ele já está no mural.";
export const AVISO_PERDIDO_REMOVIDO = "Aviso removido do mural.";
export const AVISO_PERDIDO_RESOLVIDO = "Que notícia boa! O aviso foi marcado como resolvido.";
