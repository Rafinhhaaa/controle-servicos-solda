import { useEffect, useState } from 'react';
import { View, Text, Button, TextInput, FlatList } from 'react-native';
import { salvarDados, carregarDados } from '../storage/storage';
import { Servico } from '../types/Servico';
import { ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home() {

  const [servicos, setServicos] = useState<Servico[]>([]);
  const [cliente, setCliente] = useState("");
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");

  // carregar dados ao abrir
  useEffect(() => {
    async function carregar() {
      const dados = await carregarDados("servicos");
      setServicos(dados);
    }

    carregar();
  }, []);

  // salvar sempre que mudar
  useEffect(() => {
    salvarDados("servicos", servicos);
  }, [servicos]);

  function adicionarServico() {
    if (!cliente || !descricao || !valor) return;

    const novo: Servico = {
      id: Date.now().toString(),
      cliente,
      descricao,
      valor: parseFloat(valor) || 0,
      data: new Date().toLocaleDateString()
    };

    setServicos((prev) => [...prev, novo]);

    // limpar campos
    setCliente("");
    setDescricao("");
    setValor("");
  }

  function excluirServico(id: string) {
  setServicos((prev) => prev.filter((item) => item.id !== id));
}

const total = servicos.reduce((acc, item) => acc + item.valor, 0);

  return (
  <SafeAreaView style={{ flex: 1 }}>
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          flexGrow: 1,
          justifyContent: "center" // 🔥 CENTRALIZA NA TELA
        }}
      >

        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>
          Total: R$ {total}
        </Text>

        <Text>Cliente</Text>
        <TextInput
          value={cliente}
          onChangeText={setCliente}
          style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
        />

        <Text>Descrição</Text>
        <TextInput
          value={descricao}
          onChangeText={setDescricao}
          style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
        />

        <Text>Valor</Text>
        <TextInput
          value={valor}
          onChangeText={setValor}
          keyboardType="numeric"
          style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
        />

        <View style={{ marginBottom: 20 }}>
          <Button title="Adicionar Serviço" onPress={adicionarServico} />
        </View>

        <FlatList
          data={servicos}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={{ marginTop: 10, padding: 10, borderWidth: 1 }}>
              <Text>Cliente: {item.cliente}</Text>
              <Text>Serviço: {item.descricao}</Text>
              <Text>Valor: R$ {item.valor}</Text>
              <Text>Data: {item.data}</Text>

              <Button title="Excluir" onPress={() => excluirServico(item.id)} />
            </View>
          )}
        />

      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>
);
}