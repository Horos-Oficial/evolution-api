# Patches do Baileys (patch-package)

Aplicados no `postinstall` (inclusive no `npm ci` do Dockerfile). Ao atualizar o Baileys, o
patch com a versão antiga deixa de valer: conferir se cada correção já saiu na versão nova.

`baileys+7.0.0-rc14.patch`:
- **ack de `<status>`** — o WhatsApp (nov/2026) envia `<status>` aos aparelhos vinculados e espera
  ack; sem ele derruba o stream e a sessão volta "aberta" sem receber. Mesmo patch da Evolution 2.3.8
  (evolution-foundation 2f06ff2 + 821d511). Ainda não existe no Baileys oficial.
- **`WIN_HYBRID`** no lugar de `WIN32` (aposentado pelo WhatsApp) — Baileys master 0af2386.
- **mídia em `a.whatsapp.net`** — host que não resolve; usa o host padrão — Baileys master a5c3ee7.
- **etiquetas presas depois de reconectar** — o servidor responde `type="error"` à sincronização da coleção
  (versão local inválida) e o Baileys ignorava em silêncio: a coleção ficava presa e etiquetas paravam de
  chegar. Agora descarta a versão local e pede a cópia completa do zero (27/11, testado na Evolution de teste).
