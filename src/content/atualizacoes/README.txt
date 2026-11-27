Notas de atualização publicadas no site

- Um arquivo Markdown por versão ou build publicado. O nome do arquivo vira a
  URL: 0-4-1-dev.md -> /pt/atualizacoes/0-4-1-dev/. Use a versão com hífens.
- O frontmatter é validado pelo schema em src/content.config.ts: version, tag,
  title, date, channel (protótipo | beta | estável), summary, highlights
  (1 a 6) e limits.
- A nota com a data mais recente aparece automaticamente em destaque na página
  inicial e no topo de /atualizacoes/.
- Só publicar a nota depois de a release existir no GitHub: os botões apontam
  para a tag informada (npm run check:prototype-release, no caso do protótipo).
- A nota do build para download é a que tem a tag de src/data/prototype.ts;
  a HUD aponta para ela.
- Escreva para quem usa a IDE: o que mudou, como instalar e os limites
  conhecidos. O detalhe técnico fica no repositório da IDE.
