import AsyncStorage from '@react-native-async-storage/async-storage';

// Salvar
export const salvarDados = async (chave: string, valor: any) => {
  try {
    const json = JSON.stringify(valor);
    await AsyncStorage.setItem(chave, json);
  } catch (erro) {
    console.log("Erro ao salvar:", erro);
  }
};

// Carregar (blindado)
export const carregarDados = async (chave: string) => {
  try {
    const json = await AsyncStorage.getItem(chave);

    if (json === null) return [];

    try {
      return JSON.parse(json);
    } catch {
      await AsyncStorage.removeItem(chave);
      return [];
    }

  } catch (erro) {
    console.log("Erro ao carregar:", erro);
    return [];
  }
};