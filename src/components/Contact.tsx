import { useState, type FormEvent, type InputHTMLAttributes } from "react";

const FORM_NAME = "portfolio-contact";

type Status = "idle" | "sending" | "sent" | "error";

const encode = (data: Record<string, string>) => new URLSearchParams(data).toString();

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": FORM_NAME, ...formFields(form) }),
      });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-pipe/50 py-20 sm:py-28">
      <div className="container-page grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div>
          <h2 id="contact-title" className="wdth-expanded text-4xl font-extrabold tracking-tight sm:text-5xl">
            Contact
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-steel">
            Have a question about a project or want to work together? Send a message and I'll reply by email.
          </p>
        </div>

        {status === "sent" ? (
          <div role="status" className="self-start rounded-sm bg-surface p-8 ring-1 ring-pipe/50">
            <p className="wdth-wide text-xl font-bold">Message sent</p>
            <p className="mt-2 text-steel">Thanks for reaching out. I'll get back to you soon.</p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-6 font-semibold text-signal underline underline-offset-4"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form name={FORM_NAME} onSubmit={handleSubmit} className="grid gap-5">
            <p hidden>
              <label>
                Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" autoComplete="name" />
              <Field label="Email" name="email" type="email" autoComplete="email" />
            </div>
            <Field label="Message" name="message" multiline />
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-sm bg-signal px-6 py-3 font-semibold text-signal-ink transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <p role="status" className="text-[0.95rem]">
                {status === "error" && (
                  <span className="text-ink">
                    <span aria-hidden="true" className="mr-2 inline-block size-2.5 rounded-full bg-alarm align-middle" />
                    Your message didn't send. Check your connection and try again.
                  </span>
                )}
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

// Form values as plain strings (the form has no file inputs).
function formFields(form: HTMLFormElement): Record<string, string> {
  const fields: Record<string, string> = {};
  new FormData(form).forEach((value, key) => {
    if (typeof value === "string") fields[key] = value;
  });
  return fields;
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: InputHTMLAttributes<HTMLInputElement>["autoComplete"];
}

function Field({ label, name, type = "text", multiline = false, ...props }: FieldProps) {
  const className =
    "mt-2 block w-full rounded-sm border border-pipe bg-surface px-3.5 py-3 text-base text-ink placeholder:text-steel/70 focus:border-signal focus:outline-2 focus:outline-offset-0 focus:outline-signal/30";
  return (
    <label className="block">
      <span className="text-[0.95rem] font-medium">{label}</span>
      {multiline ? (
        <textarea name={name} rows={6} required className={className} {...props} />
      ) : (
        <input name={name} type={type} required className={className} {...props} />
      )}
    </label>
  );
}
