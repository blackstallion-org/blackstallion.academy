import { LeadForm } from "@/components/sections/shared/LeadForm";

/** "Request Board Access Code" (founder's directive, 29 Nov 2026): principals and trustees ask for the shared code to the brief. */
export function RequestCode() {
  return (
    <section id="request-code" aria-labelledby="request-code-h" className="mt-20 max-w-2xl scroll-mt-28 border-t border-line pt-12">
      <h2 id="request-code-h" className="t-voice text-3xl text-bone">Request a board access code</h2>
      <p className="mt-3 text-sand">For principals, trustees and board members. The academy checks each request and sends the code to your school email.</p>
      <div className="mt-8">
        <LeadForm
          gate="board_access"
          submitLabel="Request board access code"
          fallbackEmail="partners@blackstallion.academy"
          fields={[
            { name: "name", label: "Your name", required: true, autoComplete: "name" },
            { name: "designation", label: "Role (principal, trustee, board member)", required: true, autoComplete: "organization-title" },
            { name: "organisation", label: "School and city", required: true, autoComplete: "organization" },
            { name: "email", label: "School email", type: "email", required: true, autoComplete: "email" },
            { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
          ]}
        />
      </div>
    </section>
  );
}
