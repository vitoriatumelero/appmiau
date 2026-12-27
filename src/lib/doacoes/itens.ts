export interface ItemDoacao {
  icone: string;
  titulo: string;
  descricao: string;
}

/** O que as ONGs costumam receber além do Pix, para a pessoa saber o que levar. */
export const ITENS_DOACAO: ItemDoacao[] = [
  { icone: "🍖", titulo: "Ração", descricao: "Seca ou úmida, para cães e gatos de todas as idades." },
  { icone: "💊", titulo: "Remédios", descricao: "Vermífugos, antipulgas e medicamentos, dentro da validade." },
  { icone: "🧶", titulo: "Cobertores", descricao: "Cobertores, toalhas e caminhas limpos, para os dias frios." },
];
