export interface Produto {
  id: string;
  nome: string;
  descricao?: string;
  preco: number;
  quantidade: number;
  createdAt: string;
  excluindo?: boolean;
}
