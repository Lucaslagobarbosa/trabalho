# SIGAE WEB

**Sistema Inteligente de Gerenciamento de Atendimentos de Emergência**  
Trabalho final — Estrutura de Dados Avançados · Universidade de Vassouras

Aplicação web acadêmica para cadastro e triagem de pacientes, gerenciamento de médicos, fila por prioridade, distribuição de consultas e histórico. Interface em HTML/CSS/JavaScript puro, sem etapa de compilação.

> **Aviso:** este projeto é uma simulação acadêmica com dados fictícios. Não é um produto médico, não fornece orientação clínica e não deve armazenar informações reais de pacientes.

## Como executar

1. Baixe ou extraia o ZIP.
2. Abra a pasta `sigae-web`.
3. Dê duplo clique em `index.html` ou abra-o em um navegador moderno.
4. O sistema inicia com dados demonstrativos. Cadastros e alterações ficam salvos no `localStorage` daquele navegador.

Opcionalmente, para servir a pasta por HTTP, execute no terminal dentro da pasta:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Funcionalidades

- Painel com totais de pacientes, consultas ativas, atendimentos concluídos no dia e médicos disponíveis.
- Cadastro de paciente com ID automático, horário de chegada, risco de 1 a 5 e observações.
- Reclassificação de pacientes aguardando ou em atendimento, atualizando o mesmo registro sem criar duplicidade.
- Cadastro, edição e disponibilidade de médicos.
- Chamada manual de paciente ou chamada do próximo prioritário.
- Conclusão e cancelamento de atendimento.
- Histórico, filtros e busca por ID/nome.
- Persistência local após atualizar a página.

## Regras principais

1. Risco 1 (Emergência) tem prioridade sobre 2, 3, 4 e 5.
2. Empate: horário de chegada mais antigo; persistindo, menor ID.
3. Médico elegível: disponível e sem paciente em atendimento.
4. Entre médicos elegíveis: menor número de consultas concluídas; depois, mais tempo desde a última atribuição; depois, menor ID.
5. Contador médico cresce somente ao concluir uma consulta. Cancelamento não conta como atendimento concluído.
6. Se não houver médico elegível, a chamada não remove o paciente da fila.

## Estruturas de dados implementadas

- **Tabela hash:** índice de pacientes por ID, com encadeamento separado.
- **Min-heap binário:** fila de prioridade de pacientes.
- **Árvore AVL:** índice de médicos por ID, mantendo altura balanceada.

A justificativa, os custos assintóticos e as decisões de consistência estão em [`docs/DECISOES-ARQUITETURAIS.md`](docs/DECISOES-ARQUITETURAIS.md).

## Testes

Requer Node.js 18 ou superior. Na raiz do projeto:

```bash
node tests/structures.test.js
```

Os testes verificam colisões/atualizações/busca/remoção na tabela hash, ordenação do heap e busca/percurso/balanceamento da AVL.

## Estrutura de pastas

```text
sigae-web/
├── index.html
├── css/styles.css
├── js/app.js
├── js/structures.js
├── tests/structures.test.js
├── docs/DECISOES-ARQUITETURAIS.md
└── README.md
```

## Publicar no GitHub

No terminal, dentro desta pasta (depois de criar o repositório vazio no GitHub):

```bash
git init
git branch -M main
git add .
git commit -m "chore: estrutura inicial do SIGAE WEB"
git remote add origin https://github.com/Lucaslagobarbosa/trabalho.git
git push -u origin main
```

Se o repositório já tiver um remoto configurado, confira com `git remote -v` antes de adicionar outro.

## Observações de implementação

A aplicação usa `localStorage`, portanto os dados permanecem apenas no navegador e perfil em que foram cadastrados. O botão de limpar dados do navegador pode apagar os registros. Para demonstração em outro computador, use os dados fictícios iniciais ou cadastre novos exemplos.

O roteiro de demonstração das regras obrigatórias e dos cenários adversos está em [`tests/CASOS-DE-TESTE.md`](tests/CASOS-DE-TESTE.md). Os testes automatizados das estruturas não substituem a execução dos cenários de interface no navegador.
