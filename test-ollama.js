#!/usr/bin/env node

// Teste simples para verificar se o Ollama está funcionando
const { Ollama } = require('ollama');

async function testOllama() {
  console.log('🔍 Testando conexão com Ollama...');
  
  const ollama = new Ollama({
    host: 'http://localhost:11434'
  });

  try {
    // Testar se o serviço está rodando
    const models = await ollama.list();
    console.log('✅ Ollama está rodando!');
    console.log('📋 Modelos disponíveis:');
    
    if (models.models.length === 0) {
      console.log('⚠️  Nenhum modelo encontrado. Baixe um modelo primeiro:');
      console.log('   ollama pull llama3.1:8b');
      console.log('   ou');
      console.log('   ollama pull deepseek-coder:6.7b');
      return;
    }
    
    models.models.forEach(model => {
      console.log(`   - ${model.name} (${(model.size / 1024 / 1024 / 1024).toFixed(1)}GB)`);
    });
    
    // Testar geração com o primeiro modelo disponível
    const testModel = models.models[0].name;
    console.log(`\n🤖 Testando geração com ${testModel}...`);
    
    const response = await ollama.generate({
      model: testModel,
      prompt: 'Diga apenas "Olá! Estou funcionando!" em português.',
      stream: false,
    });
    
    console.log('💬 Resposta:', response.response);
    console.log('✅ Teste completo! O Resumize está pronto para usar.');
    
  } catch (error) {
    console.error('❌ Erro ao conectar com Ollama:', error.message);
    console.log('\n📋 Para resolver:');
    console.log('1. Instale o Ollama: brew install ollama');
    console.log('2. Inicie o serviço: ollama serve');
    console.log('3. Baixe um modelo: ollama pull llama3.1:8b');
    console.log('4. Execute este teste novamente: node test-ollama.js');
  }
}

testOllama();
