# Setup do Ollama para o Resumize

Este arquivo contém instruções para configurar o Ollama no seu macOS para usar com o Resumize.

## Instalação do Ollama

### Opção 1: Homebrew (Recomendado)
```bash
brew install ollama
```

### Opção 2: Download Direto
1. Acesse: https://ollama.ai/download
2. Baixe o instalador para macOS
3. Execute o instalador

## Configuração Inicial

### 1. Iniciar o Serviço
```bash
# Iniciar o serviço do Ollama
ollama serve
```

### 2. Baixar um Modelo (escolha um)

#### Opção A: Llama 3.1 8B (Recomendado para qualidade)
```bash
ollama pull llama3.1:8b
```

#### Opção B: DeepSeek Coder 6.7B (Mais rápido)
```bash
ollama pull deepseek-coder:6.7b
```

### 3. Testar a Instalação
```bash
# Testar se o modelo está funcionando
ollama run llama3.1:8b "Olá, como você está?"
```

## Configuração no Resumize

Após instalar o modelo, edite o arquivo `src/lib/ai.ts` para usar o modelo correto:

```typescript
// Linha 9 no arquivo src/lib/ai.ts
private model = 'llama3.1:8b'; // ou 'deepseek-coder:6.7b'
```

## Verificar Status

```bash
# Ver modelos instalados
ollama list

# Ver se o serviço está rodando
ps aux | grep ollama
```

## Solução de Problemas

### Erro "Connection Refused"
- Verifique se o serviço está rodando: `ollama serve`
- Confirme se está na porta 11434: `lsof -i :11434`

### Modelo Não Encontrado
- Liste os modelos: `ollama list`
- Baixe o modelo novamente: `ollama pull <nome-do-modelo>`

### Performance Lenta
- Use um modelo menor: `deepseek-coder:6.7b`
- Feche outras aplicações que usam muita RAM
- Considere usar quantização de 4-bit (automática no Ollama)

## Recursos do Sistema

### Llama 3.1 8B
- RAM necessária: ~8-12GB
- Melhor qualidade de texto
- Mais lento

### DeepSeek Coder 6.7B
- RAM necessária: ~6-8GB
- Bom para estruturas e código
- Mais rápido

## Comandos Úteis

```bash
# Parar modelo específico
ollama stop llama3.1:8b

# Remover modelo
ollama rm llama3.1:8b

# Ver logs
tail -f ~/.ollama/logs/server.log

# Verificar versão
ollama --version
```
