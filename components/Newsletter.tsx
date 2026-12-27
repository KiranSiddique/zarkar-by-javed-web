// Newsletter is intentionally marked as pending. It does not collect emails until
// a real email marketing provider is connected (see README: "Newsletter").
export default function NewsletterSection() {
  return (
    <div>
      <h2 className="mb-4 text-[12px] tracking-[0.2em] uppercase text-rose">Newsletter</h2>
      <p className="text-sm opacity-80">
        New collections and journal stories, coming soon.
      </p>
      <p className="mt-3 text-xs opacity-50">Newsletter signup: pending email provider integration.</p>
    </div>
  );
}
