# Roteiro de testes funcionais obrigatórios

Os testes abaixo devem ser demonstrados no navegador com os dados fictícios. Recarregar a página preserva os registros no mesmo navegador.

| Caso | Procedimento | Resultado esperado |
|---|---|---|
| Prioridade fora de ordem | Cadastrar risco 5, depois risco 1 e risco 3; clicar em “Chamar próximo paciente” | O paciente de risco 1 é chamado primeiro |
| Desempate por chegada | Cadastrar dois pacientes com o mesmo risco e horários de chegada diferentes | O mais antigo aparece primeiro |
| Desempate por ID | Cadastrar dois pacientes com mesmo risco e mesmo horário | O menor ID aparece primeiro |
| Reclassificação | Alterar o risco de um paciente aguardando | O risco é atualizado no mesmo ID, sem duplicar registro; a fila reflete a nova prioridade |
| Três médicos | Cadastrar pelo menos três médicos e pacientes em sequência | A seleção considera o médico disponível com menor contador de conclusões |
| Empate entre médicos | Deixar dois médicos com mesmo contador de conclusões | É escolhido quem tem atribuição mais antiga; persistindo, menor ID |
| Atendimento simultâneo | Chamar pacientes sucessivos enquanto houver médicos elegíveis | Pacientes podem ficar em atendimento simultaneamente com médicos diferentes |
| Médico ocupado | Tentar chamar mais pacientes do que médicos elegíveis | Médico ocupado não recebe segundo paciente; sem elegível, paciente continua aguardando |
| Indisponibilidade | Marcar um médico livre como indisponível e chamar o próximo | Médico indisponível não é selecionado |
| Conclusão | Concluir um atendimento | Estado vira Concluído e o contador do médico aumenta uma vez |
| Cancelamento | Cancelar um paciente aguardando e outro em atendimento | Estado vira Cancelado; cancelamento não aumenta consultas concluídas |
| Histórico | Pesquisar por nome/ID e filtrar concluídos/cancelados | Apenas registros correspondentes são exibidos |
| Persistência | Atualizar a página após cadastros e atendimentos | Dados e estados permanecem no navegador |

## Cenários adversos para estruturas

- Tabela hash: IDs que colidem no mesmo bucket, atualização de chave existente e remoção de chave inexistente.
- Min-heap: inserções ordenadas ao contrário, prioridades repetidas e remoção até esvaziar.
- AVL: inserir IDs crescentes (caso que exige rotações) e verificar percurso em ordem e fator de balanceamento.
