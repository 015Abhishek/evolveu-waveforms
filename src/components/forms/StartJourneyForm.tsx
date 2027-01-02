import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { BRAND_TAGLINE, SUPPORT_INTEREST_OPTIONS } from "@/data/evolveu-content";
import { cn } from "@/lib/utils";

interface StartJourneyFormProps {
  introText?: string;
  compact?: boolean;
}

interface FormErrors {
  name?: string | undefined;
  email?: string | undefined;
  phone?: string | undefined;
  message?: string | undefined;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[A-Za-z\s.'-]+$/;

export function StartJourneyForm({ introText, compact = false }: StartJourneyFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const toggleArea = (option: string) => {
    setSelectedAreas((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option],
    );
  };

  const handleNameChange = (value: string) => {
    const cleaned = value.replace(/[^A-Za-z\s.'-]/g, "");
    setName(cleaned);
    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
  };

  const handlePhoneChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
    setPhone(digitsOnly);
    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2 || !NAME_REGEX.test(trimmedName)) {
      nextErrors.name = "Please enter your full name (letters only).";
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!/^\d{10}$/.test(phone)) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }

    if (message.trim().length > 1000) {
      nextErrors.message = "Message must be 1000 characters or fewer.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[2.4rem] bg-sage-mist p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pistachio text-forest">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-medium text-forest sm:text-3xl">
          Thank you for reaching out to EVOLVEU.
        </h3>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-forest/80 sm:text-base">
          We look forward to connecting with you and helping you understand the next appropriate
          step in your journey.
        </p>
        <p className="mt-4 font-serif text-base italic text-botanical">{BRAND_TAGLINE}</p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setSelectedAreas([]);
            setMessage("");
            setErrors({});
          }}
          className="mt-6 rounded-full bg-botanical px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-cream transition-colors hover:bg-forest"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {introText && (
        <p className="font-serif text-xl font-medium text-forest sm:text-2xl">{introText}</p>
      )}

      <div>
        <label
          htmlFor="journey-name"
          className="block text-xs font-medium uppercase tracking-[0.14em] text-forest"
        >
          Name
        </label>
        <input
          id="journey-name"
          name="name"
          type="text"
          required
          maxLength={80}
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
          placeholder="Your full name"
          aria-invalid={Boolean(errors.name)}
          className={cn(
            "mt-1.5 w-full rounded-full bg-sage px-5 py-3 text-sm text-forest placeholder:text-forest/60 focus:outline-none focus:ring-2",
            errors.name ? "ring-2 ring-terracotta focus:ring-terracotta" : "focus:ring-botanical",
          )}
        />
        {errors.name && <p className="mt-1.5 pl-3 text-xs text-terracotta">{errors.name}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="journey-email"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-forest"
          >
            Email address
          </label>
          <input
            id="journey-email"
            name="email"
            type="email"
            required
            maxLength={120}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={cn(
              "mt-1.5 w-full rounded-full bg-sage px-5 py-3 text-sm text-forest placeholder:text-forest/60 focus:outline-none focus:ring-2",
              errors.email
                ? "ring-2 ring-terracotta focus:ring-terracotta"
                : "focus:ring-botanical",
            )}
          />
          {errors.email && <p className="mt-1.5 pl-3 text-xs text-terracotta">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor="journey-phone"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-forest"
          >
            Phone number
          </label>
          <div
            className={cn(
              "mt-1.5 flex items-center overflow-hidden rounded-full bg-sage focus-within:ring-2",
              errors.phone
                ? "ring-2 ring-terracotta focus-within:ring-terracotta"
                : "focus-within:ring-botanical",
            )}
          >
            <span className="select-none border-r border-forest/15 bg-sage-mist/70 px-4 py-3 text-sm font-medium text-forest">
              +91
            </span>
            <input
              id="journey-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              required
              maxLength={10}
              pattern="[0-9]{10}"
              value={phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder="10-digit number"
              aria-invalid={Boolean(errors.phone)}
              className="w-full bg-transparent px-4 py-3 text-sm text-forest placeholder:text-forest/60 focus:outline-none"
            />
          </div>
          {errors.phone && <p className="mt-1.5 pl-3 text-xs text-terracotta">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <span className="block text-xs font-medium uppercase tracking-[0.14em] text-forest">
          What would you like support with?
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {SUPPORT_INTEREST_OPTIONS.map((option) => {
            const active = selectedAreas.includes(option);
            return (
              <button
                key={option}
                type="button"
                onClick={() => toggleArea(option)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                  active
                    ? "bg-terracotta text-cream shadow-sm"
                    : "bg-cream text-forest/85 hover:bg-peach",
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="journey-message"
          className="block text-xs font-medium uppercase tracking-[0.14em] text-forest"
        >
          Your message
        </label>
        <textarea
          id="journey-message"
          name="message"
          rows={compact ? 3 : 4}
          maxLength={1000}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Share anything about your health goals, life stage, or questions..."
          aria-invalid={Boolean(errors.message)}
          className={cn(
            "mt-1.5 w-full rounded-3xl bg-sage px-5 py-3.5 text-sm text-forest placeholder:text-forest/60 focus:outline-none focus:ring-2",
            errors.message
              ? "ring-2 ring-terracotta focus:ring-terracotta"
              : "focus:ring-botanical",
          )}
        />
        {errors.message && <p className="mt-1.5 pl-3 text-xs text-terracotta">{errors.message}</p>}
      </div>

      <div className="pt-1">
        <button
          type="submit"
          className="w-full rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-dark-teal px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-forest"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
