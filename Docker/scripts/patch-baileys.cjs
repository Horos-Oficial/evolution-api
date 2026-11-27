// Correções no Baileys 7.0.0-rc.9 aplicadas no build (o pacote fica em node_modules, fora do bundle).
// Se o trecho não for encontrado (Baileys atualizado), o build falha de propósito: revisar se ainda é preciso.
const fs = require('fs');

const patches = [
  {
    // Fila de mensagens recebidas com o número offline: um erro numa mensagem saía do laço e deixava
    // isProcessing = true para sempre — o número parava de processar (e confirmar) tudo, e o WhatsApp
    // parava de entregar. Ex.: aviso de grupo "participante trocou de número" quebra no JSON.parse.
    // Igual ao rc14: registra o erro e segue para a próxima.
    file: 'node_modules/baileys/lib/Socket/messages-recv.js',
    from: '                    await nodeProcessor(node);\n',
    to: "                    await nodeProcessor(node).catch(err => onUnexpectedError(err, `processing offline ${type}`));\n",
  },
];

for (const p of patches) {
  const src = fs.readFileSync(p.file, 'utf8');
  if (src.split(p.from).length !== 2) throw new Error(`patch-baileys: trecho não encontrado (ou repetido) em ${p.file}`);
  fs.writeFileSync(p.file, src.replace(p.from, p.to));
  console.log('patch-baileys: ok', p.file);
}
