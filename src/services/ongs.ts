import type { OngDoc } from "@/models";
import { normalizarSite, normalizarUsuarioRede, normalizarWhatsapp } from "@/lib/ong/contato";
import type { PerfilOngInput } from "@/lib/validation/perfilOng";
import { COLLECTIONS, lerDocumento, listarColecao, salvarDocumento } from "./db";

export const lerPerfilOng = (uid: string) => lerDocumento<OngDoc>(COLLECTIONS.ongs, uid);

/** Limpa os campos do formulário e salva o perfil da ONG. */
export function salvarPerfilOng(uid: string, dados: PerfilOngInput, logoUrl?: string) {
  const perfil: OngDoc = {
    uid,
    nome: dados.nome.trim().replace(/\s+/g, " "),
    whatsapp: normalizarWhatsapp(dados.whatsapp),
    instagram: normalizarUsuarioRede(dados.instagram),
    facebook: normalizarUsuarioRede(dados.facebook),
    site: normalizarSite(dados.site),
    enderecoDoacoes: dados.enderecoDoacoes.trim(),
    chavePix: dados.chavePix.trim(),
    atualizadoEm: Date.now(),
    ...(logoUrl ? { logoUrl } : {}),
  };
  return salvarDocumento(COLLECTIONS.ongs, uid, perfil).then(() => perfil);
}

/** Todas as ONGs cadastradas, para a tela de doações. */
export const listarOngs = () => listarColecao<OngDoc>(COLLECTIONS.ongs);
