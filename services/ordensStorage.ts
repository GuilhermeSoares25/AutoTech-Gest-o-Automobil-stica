import AsyncStorage from '@react-native-async-storage/async-storage';

export type ItemServico = {
  id: string;
  descricao: string;
  quantidade: number;
  valorUnitario: number;
};

export type ItemPeca = {
  id: string;
  descricao: string;
  quantidade: number;
  valorUnitario: number;
};

export type OrdemServico = {
  id: string;

  cliente: string;
  veiculo: string;
  placa: string;

  // Campos antigos mantidos para compatibilidade
  servico: string;
  descricao: string;
  valor: number;

  data: string;

  status:
    | 'Agendado'
    | 'Aguardando'
    | 'Em execução'
    | 'Concluído';

  // Novos campos
  servicos?: ItemServico[];
  pecas?: ItemPeca[];

  maoDeObra?: number;
  desconto?: number;

  observacoes?: string;

  quilometragemEntrada?: string;

  dataEntrada?: string;
  dataConclusao?: string;
};

const STORAGE_KEY = '@autotech:ordens';

export async function buscarOrdens(): Promise<OrdemServico[]> {
  try {
    const dados = await AsyncStorage.getItem(STORAGE_KEY);

    if (!dados) {
      return [];
    }

    return JSON.parse(dados);
  } catch (error) {
    console.log('Erro ao buscar ordens:', error);
    return [];
  }
}

export async function salvarOrdem(
  novaOrdem: OrdemServico
): Promise<void> {
  try {
    const ordensAtuais = await buscarOrdens();

    const novasOrdens = [
      novaOrdem,
      ...ordensAtuais,
    ];

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novasOrdens)
    );
  } catch (error) {
    console.log('Erro ao salvar ordem:', error);
    throw error;
  }
}

export async function excluirOrdem(id: string): Promise<void> {
  try {
    const ordens = await buscarOrdens();

    const novasOrdens = ordens.filter(
      (ordem) => ordem.id !== id
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novasOrdens)
    );
  } catch (error) {
    console.log('Erro ao excluir ordem:', error);
    throw error;
  }
}
export async function atualizarOrdem(
  ordemAtualizada: OrdemServico
): Promise<void> {
  try {
    const ordens = await buscarOrdens();

    const novasOrdens = ordens.map((ordem) =>
      ordem.id === ordemAtualizada.id
        ? ordemAtualizada
        : ordem
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novasOrdens)
    );
  } catch (error) {
    console.log('Erro ao atualizar ordem:', error);
    throw error;
  }
}