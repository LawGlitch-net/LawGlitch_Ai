---
{
  "title": "Redaction before AI: a practical privacy checklist",
  "description": "Use redaction before AI to protect sensitive legal files. Learn what to remove, how to preserve context, and why every research answer still needs human review.",
  "slug": "redaction-before-ai",
  "primaryKeyword": "redaction before AI",
  "secondaryKeywords": [
    "private legal AI",
    "cited legal research"
  ],
  "cluster": "private-legal-ai",
  "date": "2026-12-12",
  "updated": "2026-12-12",
  "author": "lawglitch-team",
  "jurisdiction": "global",
  "tags": [
    "privacy",
    "redaction"
  ],
  "category": "Privacy",
  "noindex": false,
  "draft": false,
  "faq": [
    {
      "q": "Is redaction the same as anonymisation?",
      "a": "Not necessarily. Context or a retained replacement map may leave a person identifiable. Review the full information and the applicable legal definition."
    },
    {
      "q": "Does a local interface mean the model is local?",
      "a": "No. A tool can perform redaction or browser actions locally while sending a sanitised prompt to a connected model provider. Check each processing stage."
    }
  ],
  "sources": [
    {
      "title": "India Code \u2014 official statutes",
      "url": "https://www.indiacode.nic.in/"
    },
    {
      "title": "NIST \u2014 AI Risk Management Framework",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  ]
}
---

Redaction before AI removes or replaces sensitive information before a document or prompt reaches a connected AI provider. Removing a client's name from an answer does not undo disclosure in the original request. Privacy needs to begin at the point where information leaves your control.

This checklist is educational, not a determination that any tool satisfies your firm's professional obligations. Read the [private legal AI guide](/guides/private-legal-ai), explore [Saul](/saul), and see how these checks apply to [anticipatory bail research](/insights/anticipatory-bail-bnss).

## Define what the question needs

A limitation question may require dates, the claim type, and jurisdiction. It usually does not need a full name, home address, identification number, or bank details. A drafting task can need more factual context, but that is not a reason to share an entire file indiscriminately.

Distinguish identifiers from legally material facts. Removing a relevant event date may make research less useful; retaining an unnecessary account number creates avoidable exposure. Apply the firm's policy and the circumstances of the matter.

## Review indirect clues too

Direct identifiers include names, emails, phone numbers, and account numbers. Indirect clues include unusual job titles, precise locations, or distinctive factual combinations. A document without a name can still be identifiable.

Inspect metadata, headers, comments, and tracked changes where relevant. A visual black box does not securely redact text if the underlying content remains recoverable. Check exported files independently before sharing them.

Use stable placeholders such as CLIENT_A and WITNESS_B, keeping any replacement map separate from the external request. Our [data redaction definition](/glossary/data-redaction) explains why redaction and anonymisation are not necessarily equivalent.

## Inspect the boundary before sending

A local interface does not automatically mean local inference. Browser actions may run on your device while a connected model processes instructions elsewhere. Describe these stages separately in internal guidance.

Saul detects sensitive details and redacts them in the browser before the AI request, then restores original details in the reply. This sequence does not remove the need to inspect the redaction or understand the connected provider's terms.

Confirm where prompts, attachments, replacement maps, logs, and outputs travel. Investigate retention settings and contractual terms directly with the provider. Avoid an unqualified claim that nothing leaves the device when a workflow uses external inference.

## Retain useful legal context

A redacted prompt should still state the jurisdiction, chronology, procedural posture, and requested output. Mark uncertainty explicitly. If a fact is unknown, say so rather than allowing the tool to infer it.

Request cited propositions, distinguishing statute, case law, and commentary. Ask the model to identify missing information. If redaction changes an important distinction, revise the prompt with a safe, accurate description.

## Review restoration and sources

Check that restored details are consistent and information has not been attributed to the wrong person. Verify citations, quotations, dates, and propositions against primary sources. Separate a research note from approved client advice.

Store reviewed work under the firm's existing retention and access policies. A repeatable process defines the task, minimises inputs, inspects the outgoing request, verifies sources, reviews restoration, and approves the result. The tool supports that process; it does not replace professional responsibility.
