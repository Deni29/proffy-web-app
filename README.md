# proffy-web-app

Aplicação de estudo e cadastro de professores, com clientes web e mobile.

## Ambiente

Utilize Node.js 22.22.2 (ficheiro `.nvmrc`), ou uma versão compatível indicada em cada `package.json`. O npm é o gestor de dependências deste repositório; os antigos lockfiles Yarn foram removidos para evitar resoluções divergentes e alertas sobre dependências que já não são instaladas.

### Web

```sh
cd web
npm ci
cp .env.example .env.local
npm start
npm test
npm run build
```

O Vite executa o servidor de desenvolvimento em localhost:3000. O resultado da compilação é `dist/` (configure o alojamento estático para encaminhar rotas como `/study` para `index.html`).

### Mobile

```sh
cd mobile
npm ci
cp .env.example .env
npm start
npm run typecheck
npm test
npm run export
```

O projecto usa Expo SDK 58 e React Native 0.88. O comando de exportação gera os bundles Web, Android e iOS; não gera binários instaláveis. Utilize um development build compatível com o SDK para testar em dispositivos.

### API

Os clientes preservam os endpoints e o formato de dados existentes. Configure `VITE_API_URL` no cliente Web e `EXPO_PUBLIC_API_URL` no Mobile com o endereço da sua API. No Mobile em dispositivo físico/emulador, configure explicitamente o endereço acessível a partir do dispositivo; o valor de localhost é apenas um exemplo. Os valores HTTP de exemplo são apenas para desenvolvimento; utilize HTTPS em produção. As variáveis são públicas, portanto não inclua segredos.

O caminho `server` é uma referência Git (gitlink) ao commit original, sem os ficheiros do servidor neste repositório. O backend deve ser obtido/configurado separadamente; esta alteração não modifica essa referência.

## Segurança e validação

Consulte [SECURITY.md](SECURITY.md) para o registo da atualização e as verificações antes da integração.
