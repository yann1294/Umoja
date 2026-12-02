# Public site feedback — November 2026

Status: compatible homepage changes implemented on `mygobranch`; deferred items below
need separate decisions. Source: stakeholder document “Umoja Site” (homepage remarks, a proposed
section outline, and marketplace examples).

## Content precedence

The homepage renders a published `homepage:home` CMS page first and falls back to the EN/FR message
catalogues. On 2026-11-06 the development Supabase project held no CMS pages, so these fallback
changes are what visitors see. If a homepage page is published later, editors must update the same
fields through `/{locale}/admin/content` (draft, preview both locales, review, publish); the new
fields are listed on the Homepage surface.

## Disposition

1. **Commercial hero:** the introduction now leads with hiring one professional or a team. The
   sentence “Every request is qualified by people, not opened to public bidding” was removed from
   the hero; human qualification remains a product rule and is still explained in “How Umoja works”.
2. **“Join the network” in the hero:** replaced with “Hire a team” / “Recruter une équipe”, linking
   to `/{locale}/hire#team`.
3. **Expressive hero media:** replaced the abstract logo graphic with a code-native, decorative
   animation of a brief being reviewed and assembled into a team (product, data, cloud, design).
   It is static under `prefers-reduced-motion`, has no audio, and costs no media download. No
   approved video exists in the repository.
4. **Section order:** services (individual/team) → capabilities → benefits → how it works → talent
   → selected work → final paths, following the requested outline.
5. **Benefits:** a new section states only rules the platform enforces today: reviewed public
   profiles, one specialist or a full team, private by default, English/French parity.
6. **Contributor paths:** “Are you a seasoned professional? Join the network” (to Join) and “Want to
   strengthen your skills first? Explore AfricIT” (to the AfricIT page). The client card stays first
   and visually primary.
7. **Testimonials:** omitted. No testimonial with recorded permission and publication approval
   exists; the selected-work section keeps its honest empty state.

## Deferred — needs a decision or a later phase

| Request | Why deferred | Depends on |
| --- | --- | --- |
| Hero video | No licensed, consented documentary footage of real Umoja work exists. Needed: 15–30 s, muted, loopable footage per brand-system §6, with a poster frame, captions if speech, and releases for everyone shown. | Asset and releases |
| “AfroGuru” / “AfricIT GuruZ” naming | Spelled two ways in the source and absent from the brand system; it also implies a named mentor or programme that does not exist yet. | Brand/naming approval; Prompt 21 |
| “Get trained by AfricIT” | AfricIT workshops, registrations, and learning resources are planned for Prompt 21. The homepage describes AfricIT but does not offer enrolment. | Prompt 21 |
| “Our coaching” | No coaching service, owner, or workflow exists. | Product and owner decision |
| “Marketplace with search” | A filter over already approved, consented public profile fields could fit curated discovery; open search, bidding, or packaged gigs would change the model in ADR 0002. | Decision on discovery scope |
| “AI recommendations” | The blueprint excludes AI-based hiring decisions and opaque ranking from the MVP. | Governance decision; Prompt 17 staffing evidence |
| Testimonials | Need recorded permission and publication approval per quote. | Consent records; Prompt 22 |

The marketplace comparison (Upwork, Fiverr, Contra, Toptal, and others) is research input only and
does not change the engagement model.

## Integration follow-up on mygobranch

Checked 2026-12-02. The configured development CMS returned no `home` page records in either
locale, so no published homepage was overwritten. Both locales use the message fallbacks.
Existing published fields, if created later or present in another environment, take precedence:
edit the EN and FR drafts in the Homepage editor, preview each, submit for review, and publish
through the existing permissions. Missing fields retain their fallback copy. No editorial write
was performed during this check.

The Homepage editor now exposes the existing engagement titles, descriptions, actions and detail
labels/values; capability headings, cards and action; operating headings and steps; talent eyebrow;
and selected-work headings, publication status, empty-state copy and action. Alongside the already
exposed hero, benefits, talent preview and final paths, these cover all rendered homepage body copy.
Shared header/footer navigation, accessibility labels and the embedded brand logo remain shared
shell/message assets, not Homepage fields. Section numbers and decorative symbols remain structural.
SEO title and description retain the editor's existing dedicated controls. Legacy message sections
not rendered on the homepage are excluded.

The complete surface contains 100 structured fields. The active CMS validator now accepts the
existing camelCase field keys and up to 200 blocks, allowing a full homepage plus retained body or
auxiliary blocks. Text sanitization, field bounds, revisions, preview capabilities, review and
publish authorization are unchanged. Bilingual tests verify every field is editable, rendered,
and accepted by validation, with fallback for omitted fields.

The date-dependent profile test uses a fixed clock restored after each test; production expiry
logic is unchanged. The separate [marketplace decision memo](marketplace-model-decision-memo.md)
contains sourced recommendations only.

### Verification and remaining work

- Focused unit tests: 14 passed across profile safety, CMS field coverage and homepage/editor
  integration. Full unit run: 198 passed, 11 intentionally skipped.
- Formatting, lint, type-check and `git diff --check`: passed.
- Focused homepage Playwright: 27 passed, 50 intentional per-project skips across the configured
  viewport/orientation matrix. Reviewed 22 EN/FR homepage images, the narrow French stress fixture,
  and three navigation captures whose translucent backdrop includes the changed hero. Only these
  26 affected baselines were updated; no unrelated failure baseline was accepted.
- Production compilation passed as part of the focused Playwright server setup. The final build
  stage of the aggregate Quality command was not reached.
- Aggregate browser run stopped after failures: 67 passed, 83 failed, 4 interrupted, 174 skipped,
  134 not run. The reused local server lacked `DESIGN_SYSTEM_ENABLED=true`, so design-system CMS
  and workspace fixtures returned 404. Remote fixture failures were not investigated in this
  homepage scope. This is not a passing full Quality result. Final full-suite/build confirmation
  remains for PR Quality CI with its configured server and fixtures; no CI pass is claimed.
- Genuine Chrome zoom: reset to 100%, then five native zoom-in steps; Chrome displayed 200% and
  the English hero/navigation and service heading reflowed visibly. French navigation reached the
  correct title/URL but native Chrome capture remained blank, so French 200% visual verification
  remains pending. Device scale emulation was not substituted for browser zoom.
- Physical Android/iPhone results and the existing Gate B/C owner, legal/privacy, consent, recovery,
  email and adverse-network launch checks remain open in the release-readiness record.

These integration edits were prepared for review. No deployment or CMS publication was
performed. Full Quality and French 200% visual verification remain open.
