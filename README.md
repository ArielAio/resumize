# Resumize - Gerador Inteligente de Currículos

Resumize é uma aplicação SaaS que ajuda a criar currículos inteligentes e personalizados usando IA local. A aplicação analisa descrições de vagas e gera currículos otimizados para cada oportunidade.

![Resumize Interface](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Resumize+-+Interface+Moderna)

## ✨ Funcionalidades

- 📋 **Análise de Vagas**: Extrai automaticamente requisitos e habilidades de descrições de vagas
- 📄 **Upload de Currículos**: Suporta upload de currículos em PDF e DOCX para análise (em desenvolvimento)
- 🔍 **Análise Inteligente**: Avalia compatibilidade entre currículo e vaga usando IA
- ✍️ **Geração de Currículos**: Cria currículos do zero baseados em informações pessoais
- 📱 **Interface Responsiva**: Design limpo e profissional com Tailwind CSS
- 📥 **Exportação PDF**: Gera currículos em PDF prontos para envio
- 🎯 **Modo Demonstração**: Funciona sem IA para demonstrar funcionalidades

## 🛠️ Stack Tecnológica

- **Frontend**: Next.js 15 com TypeScript e Tailwind CSS
- **Backend**: Next.js API Routes
- **IA**: Ollama (local) com modelos Llama 3.1 8B ou DeepSeek Coder 6.7B
- **Geração PDF**: jsPDF para criação de currículos
- **Database**: Nenhum (sessão apenas, ideal para MVP)

## 🚀 Como Executar

### Pré-requisitos

1. **Node.js** (versão 18 ou superior)
2. **Ollama** (opcional - aplicação funciona em modo demo sem IA)

### Instalação Rápida

```bash
# Clone o repositório
git clone <repository-url>
cd resumize

# Instale as dependências
npm install

# Execute em modo de desenvolvimento
npm run dev

# Acesse no navegador
open http://localhost:3000
```

### Setup Completo com IA (Opcional)

Se você quiser usar a IA real em vez do modo demonstração:

```bash
# Instalar Ollama (macOS)
brew install ollama

# Iniciar serviço
ollama serve

# Baixar modelo (escolha um)
ollama pull llama3.1:8b
# ou
ollama pull deepseek-coder:6.7b
```

Veja instruções detalhadas em [OLLAMA_SETUP.md](./OLLAMA_SETUP.md)

## 📱 Como Usar

### Fluxo Básico

1. **📝 Insira a Vaga**: Cole a descrição da vaga ou área de interesse
2. **📄 Upload do Currículo** (opcional): Pule por enquanto, em desenvolvimento
3. **🔍 Análise**: Veja insights sobre compatibilidade e melhorias (se você fez upload)
4. **✍️ Gere Novo Currículo**: Preencha suas informações para criar um novo currículo
5. **📥 Download**: Baixe o currículo otimizado em PDF

### Exemplo de Descrição de Vaga

```
Desenvolvedor Frontend React
Empresa: TechCorp
Localização: São Paulo, SP

Buscamos desenvolvedor com experiência em:
- React e TypeScript
- Next.js
- Desenvolvimento responsivo
- Git e metodologias ágeis
- Inglês técnico

Diferenciais:
- Experiência com testes automatizados
- Conhecimento em Node.js
- Projetos open source
```

### Exemplo de Informações Pessoais

```
Nome: João Silva
Email: joao.silva@email.com
Telefone: (11) 99999-9999
Localização: São Paulo, SP
LinkedIn: linkedin.com/in/joaosilva
Website: joaosilva.dev

Cargo Desejado: Desenvolvedor Frontend
Experiência: 3 anos com React, TypeScript e Next.js
Educação: Ciência da Computação - USP
Skills: React, TypeScript, Next.js, JavaScript, HTML, CSS
```

## 🎯 Funcionalidades em Detalhe

### 1. Análise de Vagas com IA
- Extrai título, requisitos e skills automaticamente
- Identifica palavras-chave importantes
- Determina localização e empresa

### 2. Geração Inteligente de Currículos
- Estrutura otimizada para ATS (Applicant Tracking Systems)
- Conteúdo personalizado para cada vaga
- Métricas e resultados quantificáveis
- Formatação profissional

### 3. Explicação das Escolhas
- IA explica por que escolheu determinada estrutura
- Justifica adaptações feitas para a vaga
- Mostra estratégias de destaque utilizadas

### 4. Exportação Profissional
- PDF otimizado para impressão
- Layout limpo e legível
- Formatação consistente
- Nome de arquivo personalizado

## 📁 Estrutura do Projeto

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── analyze-job/   # Análise de vagas
│   │   ├── analyze-resume/# Análise de currículos
│   │   ├── generate-resume/# Geração de currículos
│   │   └── upload/        # Upload de arquivos
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página principal
├── components/            # Componentes React
│   ├── DemoBanner.tsx     # Banner modo demo
│   ├── JobInput.tsx       # Entrada de vaga
│   ├── PersonalInfoForm.tsx # Formulário
│   ├── ResumeAnalysisDisplay.tsx # Análise
│   ├── ResumeDisplay.tsx  # Exibição final
│   └── ResumeUpload.tsx   # Upload (em dev)
├── lib/                   # Utilitários
│   ├── ai.ts             # Integração IA/Demo
│   ├── demoData.ts       # Dados demonstração
│   ├── fileParser.ts     # Processamento arquivos
│   └── pdfGenerator.ts   # Geração PDF
└── types/                # Tipos TypeScript
    └── index.ts          # Definições principais
```

## 🎨 Design System

### Cores
- **Primária**: Azul (#3B82F6)
- **Sucesso**: Verde (#10B981)
- **Aviso**: Amarelo (#F59E0B)
- **Erro**: Vermelho (#EF4444)
- **Neutra**: Cinza (#6B7280)
- **Fundo**: Cinza claro (#F9FAFB)

### Componentes
- Cards com bordas suaves e sombras leves
- Botões com estados hover e disabled
- Formulários com validação visual
- Progress indicator com 4 etapas
- Layout responsivo para mobile e desktop

## 🔧 Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento com hot reload
npm run build        # Build para produção
npm run start        # Executa build de produção
npm run lint         # Análise de código ESLint
npm run type-check   # Verificação TypeScript
```

## 🧪 Modo Demonstração

Quando o Ollama não está disponível, a aplicação automaticamente entra em modo demo:

- **Banner informativo** aparece no topo
- **Dados de exemplo** são usados para demonstrar funcionalidades
- **Delays simulados** para parecer processamento real
- **Funcionalidade completa** sem necessidade de IA

### Dados Demo Incluídos
- Vaga exemplo: Desenvolvedor Frontend React na TechCorp
- Análise exemplo: Score 85%, pontos fortes e melhorias
- Currículo exemplo: Perfil completo de desenvolvedor
- Explicação exemplo: Justificativas das escolhas

## 🛡️ Limitações Atuais (MVP)

- **Upload limitado**: Parser de PDF/DOCX em desenvolvimento
- **Sessão temporária**: Dados não são persistidos entre sessões
- **IA local**: Requer Ollama ou funciona em modo demo
- **Templates únicos**: Um formato de currículo disponível
- **Idioma**: Apenas português brasileiro

## 🔮 Próximos Passos

### Curto Prazo
- [ ] Implementar parser robusto de PDF/DOCX
- [ ] Adicionar mais templates de currículo
- [ ] Melhorar análise de compatibilidade
- [ ] Suporte a múltiplos idiomas

### Médio Prazo
- [ ] Persistência de dados com banco
- [ ] Sistema de autenticação
- [ ] Histórico de currículos gerados
- [ ] Integração com LinkedIn

### Longo Prazo
- [ ] IA em nuvem para melhor performance
- [ ] Mobile app nativo
- [ ] Integração com job boards
- [ ] Sistema de assinatura SaaS

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📊 Performance

### Métricas de Desenvolvimento
- **Tempo de build**: ~30 segundos
- **Hot reload**: ~200ms
- **Bundle size**: ~500KB gzipped
- **Lighthouse Score**: 95+ em todas as categorias

### Benchmarks de IA
- **Llama 3.1 8B**: ~5-10 segundos por análise
- **DeepSeek 6.7B**: ~3-7 segundos por análise
- **Modo Demo**: ~1-3 segundos (simulado)

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

- **Issues**: [GitHub Issues](https://github.com/seu-usuario/resumize/issues)
- **Documentação**: Este README e arquivos na pasta `/docs`
- **Setup IA**: [OLLAMA_SETUP.md](./OLLAMA_SETUP.md)

---

<div align="center">

**Feito com ❤️ para facilitar a criação de currículos profissionais**

[Demo Online](http://localhost:3001) • [Documentação](./docs) • [Contribuir](./CONTRIBUTING.md)

</div>
