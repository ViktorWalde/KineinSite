import { normalize, summary, type Contributor, type Task } from "./model";
import { repositories } from "./repositories";
import { collaborateFor, documentLocale } from "../../i18n/collaborate";

const locale = documentLocale();
const copy = collaborateFor(locale);
const t = copy.client;
function repositoryName(name: string): string {
  const repository = repositories.find((item) => item.name === name);
  return repository ? copy.repositories[repository.id] : name;
}

function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}
function externalLink(
  href: string,
  className: string,
  text: string,
): HTMLAnchorElement {
  const link = element("a", className, text);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

// Conteúdo externo entra como texto, nunca como HTML ou URL arbitrária.
export function taskCard(task: Task): HTMLElement {
  const card = element("article", "task-card card");
  card.dataset["itemKey"] = `${task.repository.id}:${String(task.number)}`;
  card.dataset["itemVersion"] = JSON.stringify([
    task.updatedAt,
    task.status,
    task.title,
    task.labels,
    task.assignees,
  ]);
  const meta = element(
    "p",
    "task-meta",
    `${repositoryName(task.repository.name)} / #${String(task.number)}`,
  );
  const title = element("h4", "task-title");
  const url = `${task.repository.url}/issues/${String(task.number)}`;
  title.append(externalLink(url, "", task.title));
  const description = element(
    "p",
    "task-description",
    summary(task.description) || t.noDescription,
  );
  card.append(meta, title, description);
  const labels = element("ul", "task-labels");
  labels.setAttribute("aria-label", t.labels);
  for (const label of task.labels.slice(0, 5)) {
    const badge = element(
      "li",
      normalize(label) === "good first issue"
        ? "task-label task-label-first"
        : "task-label",
      normalize(label) === "good first issue" ? t.firstLabel : label,
    );
    labels.append(badge);
  }
  card.append(labels);
  if (task.assignees.length)
    card.append(
      element(
        "p",
        "task-assignees",
        `${t.assignees}${task.assignees.map((name) => `@${name}`).join(", ")}`,
      ),
    );
  if (task.description.length > 220) {
    const details = element("details", "task-details");
    details.append(
      element("summary", "", t.readMore),
      element("p", "task-full-description", task.description),
    );
    card.append(details);
  }
  const date = new Date(task.updatedAt);
  if (Number.isFinite(date.getTime())) {
    const stamp = element(
      "time",
      "task-date",
      `${t.updated}${new Intl.DateTimeFormat(locale).format(date)}`,
    );
    stamp.dateTime = date.toISOString();
    card.append(stamp);
  }
  card.append(externalLink(url, "inline-link task-action", t.view));
  return card;
}

export function contributorCard(person: Contributor): HTMLElement {
  const card = element("li", "contributor-card card");
  card.dataset["itemKey"] = person.login.toLowerCase();
  card.dataset["itemVersion"] = JSON.stringify(person);
  const monogram = element(
    "span",
    "contributor-monogram",
    person.login.slice(0, 2).toUpperCase(),
  );
  monogram.setAttribute("aria-hidden", "true");
  const text = element("div", "contributor-copy");
  text.append(
    externalLink(
      `https://github.com/${encodeURIComponent(person.login)}`,
      "contributor-signature",
      `@${person.login}`,
    ),
  );
  const label =
    person.login.toLowerCase() === "viktorwalde" ? t.maintainer : "";
  const projects = person.projects.map(repositoryName).join(" · ");
  text.append(element("p", "collab-note", `${label}${projects}`));
  text.append(
    element(
      "p",
      "collab-note",
      t.commits(person.commits, person.commits.toLocaleString(locale)),
    ),
  );
  card.append(monogram, text);
  return card;
}
