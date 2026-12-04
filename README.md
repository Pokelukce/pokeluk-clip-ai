# POKELUK CLIP AI

Aplicação web em Next.js para organizar a criação de clipes de lives.

## Desenvolvimento
```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Deploy na Vercel
Importe este repositório na Vercel e mantenha as configurações padrão do Next.js.

## Estado atual
Esta primeira versão entrega a interface responsiva e a prévia do layout vertical (webcam em cima e gameplay embaixo). A análise automática de VODs da Twitch/Kick, transcrição, detecção de momentos e renderização final ainda precisam de serviços de processamento e credenciais. Não insira tokens secretos no código do navegador; configure-os como variáveis de ambiente no servidor quando a integração for implementada.

## Próximas integrações
- Ingestão autorizada de VODs da Twitch e Kick.
- Serviço de transcrição e detecção de momentos.
- Renderização de vídeo 9:16 com FFmpeg em worker externo.
- Armazenamento temporário e links de download.
