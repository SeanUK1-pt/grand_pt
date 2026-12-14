import type { ReactNode } from "react";
import type { PolicyBlock, PrivacyPolicy } from "@/data/privacy-policy";

const EMAIL = "privacy@algarveboatgroup.com";
const CNPD = "www.cnpd.pt";

// Turns the privacy email and the CNPD address in plain policy text into
// links. The email link is excluded from click tracking (data-no-track) so
// reading the policy doesn't register as a sales email click.
function linkify(text: string): ReactNode[] {
  return text.split(new RegExp(`(${EMAIL.replace(".", "\\.")}|${CNPD.replace(/\./g, "\\.")})`)).map((part, i) => {
    if (part === EMAIL) {
      return (
        <a key={i} href={`mailto:${EMAIL}`} data-no-track className="underline underline-offset-2 hover:text-text-strong">
          {part}
        </a>
      );
    }
    if (part === CNPD) {
      return (
        <a key={i} href={`https://${CNPD}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-text-strong">
          {part}
        </a>
      );
    }
    return part;
  });
}

function Block({ block }: { block: PolicyBlock }) {
  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-2 pl-6 marker:text-text-subtle">
        {block.items.map((item) => (
          <li key={item.lead} className="text-body leading-relaxed text-text-muted text-pretty">
            <strong className="font-semibold text-text-strong">{item.lead}</strong> {linkify(item.text)}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p className="text-body leading-relaxed text-text-muted text-pretty">
      {block.lead && <strong className="font-semibold text-text-strong">{block.lead} </strong>}
      {linkify(block.text)}
    </p>
  );
}

export default function PrivacyPolicyPage({ policy }: { policy: PrivacyPolicy }) {
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-2xl px-6">
        <h1 className="text-headline font-semibold tracking-tight text-balance text-text-strong">{policy.title}</h1>
        <p className="mt-3 text-body-sm text-text-subtle">
          {policy.updatedLabel}: {policy.updated}
        </p>
        <div className="mt-10 flex flex-col gap-10">
          {policy.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-4">
              <h2 className="text-title font-semibold tracking-tight text-text-strong">{section.heading}</h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
