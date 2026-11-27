import type { Locale } from "../../i18n/config";

// Prepara uma proposta para a pessoa revisar no GitHub. Não envia conteúdo
// nem aplica labels: o mantenedor combina o escopo antes da implementação.
const bodies: Record<Locale, (subject: string) => [string, string]> = {
  "pt-BR": (subject) => [
    `Proposta de colaboração: ${subject}`,
    `Olá! Gostaria de contribuir com ${subject.toLowerCase()}.

## O que proponho
[Descreva uma melhoria pequena e o resultado esperado.]

## Limites da contribuição
[Informe o que pretende alterar e o que fica fora. A proposta deve ser independente da trilha principal.]

## Ambiente e disponibilidade
[Versão da IDE, sistema, ferramentas e equipamento, se forem necessários. Não há prazo presumido.]

## Como pretendo verificar o resultado
[Passos, comandos, capturas ou outras evidências que conseguirei apresentar.]

Aguardo o alinhamento do escopo antes de começar a implementação.`,
  ],
  "en-US": (subject) => [
    `Contribution proposal: ${subject}`,
    `Hi! I'd like to contribute with ${subject.toLowerCase()}.

## What I propose
[Describe a small improvement and the expected result.]

## Limits of the contribution
[State what you plan to change and what stays out. The proposal must be independent from the main track.]

## Environment and availability
[IDE version, system, tools and equipment, if needed. There is no assumed deadline.]

## How I plan to verify the result
[Steps, commands, screenshots or other evidence I will be able to show.]

I'll wait for the scope to be agreed before starting the implementation.`,
  ],
};

export function proposalUrl(
  repository: string,
  subject: string,
  locale: Locale = "pt-BR",
): string {
  const [title, body] = bodies[locale](subject);
  const parameters = new URLSearchParams({ title, body });
  return `${repository}/issues/new?${parameters.toString()}`;
}
