# AMYCC Website 2.0 — Implementation Notes

## Direction
Institutional and international-NGO visual direction, retaining AMYCC's existing identity and Arabic/French/English support.

## Safety rules
- All work is developed on `feature/amycc-website-2.0-institutional`; do not commit directly to `main`.
- Preserve existing public routes, Supabase schema, form submissions, authentication, RBAC and admin workflows.
- Do not publish invented impact statistics, partner logos, board member names, financial figures or legal claims.
- Do not expose member, volunteer, donor or partner application data.
- Publish legal and financial documents only after approval and privacy review.

## Delivered in this branch
- Reusable institutional page component with responsive layouts and RTL/LTR-safe spacing.
- Governance page in Arabic, French and English.
- Transparency page in Arabic, French and English.
- Footer discovery links to the new institutional pages.

## Platform work still requiring repository-level verification
- Review every Supabase RLS policy against anonymous, authenticated non-admin and role-specific admin users.
- Verify server-side authorization on every admin page and mutation route.
- Test form validation, rate limiting, upload MIME/size limits and anti-spam controls.
- Add accessibility checks (keyboard navigation, labels, contrast, reduced motion) and automated Lighthouse/Core Web Vitals checks.
- Verify backups and recovery procedures in the Supabase project.
- Run `npm test`, `npm run lint` and `npm run build` in CI before merging.

## Release process
1. Review the branch diff and run all checks.
2. Test Arabic RTL, French LTR and English LTR on mobile and desktop.
3. Verify existing admin and public forms still work.
4. Publish only approved documents and verified organizational information.
5. Merge through a reviewed pull request after checks pass.
