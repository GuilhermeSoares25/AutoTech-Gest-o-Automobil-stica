import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@autotech:agendamentos';

export type Agendamento = {
  id: string;
  cliente: string;
  veiculo: string;
  placa: string;
  data: string;
  horario: string;
  servico: string;
  observacoes: string;
  status: 'Agendado' | 'Confirmado' | 'Concluído' | 'Cancelado';
};

export async function buscarAgendamentos(): Promise<Agendamento[]> {
  try {
    const dados = await AsyncStorage.getItem(STORAGE_KEY);

    if (!dados) {
      return [];
    }

    return JSON.parse(dados);
  } catch (error) {
    console.log('Erro ao buscar agendamentos:', error);
    return [];
  }
}

export async function salvarAgendamento(
  novoAgendamento: Agendamento
): Promise<void> {
  try {
    const agendamentos = await buscarAgendamentos();

    const novosAgendamentos = [
      ...agendamentos,
      novoAgendamento,
    ];

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novosAgendamentos)
    );
  } catch (error) {
    console.log('Erro ao salvar agendamento:', error);
    throw error;
  }
}

export async function atualizarAgendamento(
  agendamentoAtualizado: Agendamento
): Promise<void> {
  try {
    const agendamentos = await buscarAgendamentos();

    const novosAgendamentos = agendamentos.map(
      (agendamento) =>
        agendamento.id === agendamentoAtualizado.id
          ? agendamentoAtualizado
          : agendamento
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novosAgendamentos)
    );
  } catch (error) {
    console.log('Erro ao atualizar agendamento:', error);
    throw error;
  }
}

export async function excluirAgendamento(
  id: string
): Promise<void> {
  try {
    const agendamentos = await buscarAgendamentos();

    const novosAgendamentos = agendamentos.filter(
      (agendamento) => agendamento.id !== id
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novosAgendamentos)
    );
  } catch (error) {
    console.log('Erro ao excluir agendamento:', error);
    throw error;
  }
}