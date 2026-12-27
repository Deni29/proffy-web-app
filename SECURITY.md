# Registo de remediação de dependências — 27/12/2026

O painel Dependabot passou de 730 alertas inicialmente identificados para 804 alertas abertos após nova análise. Os quatro manifestos afectados são:

| Manifesto anterior | Alertas abertos |
| --- | ---: |
| web/yarn.lock | 269 |
| web/package-lock.json | 247 |
| mobile/yarn.lock | 149 |
| mobile/package-lock.json | 139 |

Auditoria npm dos lockfiles originais: 219 vulnerabilidades na aplicação Web (18 críticas) e 82 na Mobile (17 críticas). A contagem npm agrupa vulnerabilidades por pacote e não é equivalente à contagem de alertas por aviso e manifesto do Dependabot.

## Remediação

- Web: substituir a cadeia obsoleta Create React App/Webpack por Vite, actualizar React, React Router, Axios e TypeScript; adaptar a entrada e a navegação; adicionar testes de integração.
- Mobile: substituir a antiga cadeia Expo SDK 38, incluindo a distribuição React Native via arquivo GitHub, pelo SDK 58 e módulos nativos compatíveis. Migrar React Navigation, AsyncStorage, os botões nativos e o carregador de fontes. Preservar os nomes das rotas, a chave e o formato JSON dos favoritos. Substituir o endereço privado fixo por configuração de ambiente, usando localhost apenas para desenvolvimento.
- npm como único gestor, com lockfiles reconstruídos a partir de versões corrigidas. Remover os dois lockfiles Yarn antigos.
- Overrides limitados: uuid do xcode e minimatch do fingerprint. Reavaliar quando os pacotes upstream aceitarem versões corrigidas.
- Configurar CI para revisão de dependências, testes, compilação Web e exportação Mobile. Os testes Web usam API simulada.

## Limitações

O servidor não está disponível como código neste repositório. A referência Git original é preservada e a integração com a API real requer validação separada. A atualização directa de um SDK muito antigo é uma migração significativa; testar a navegação, os favoritos persistidos (incluindo migração de instalação antiga) e a aparência em Android/iOS físicos antes do merge. Nenhum alerta é ignorado ou dispensado e a confirmação do encerramento depende da nova análise Dependabot da branch principal após a integração.
