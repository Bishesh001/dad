"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, MessageCircle } from "lucide-react";
import { PRODUCT_OPTIONS } from "@/lib/products";
import { enquirySchema, type Enquiry } from "@/lib/validation";
import { enquiryUrl } from "@/lib/whatsapp";

export function EnquiryForm() {
  const requested = useSearchParams().get("product") ?? "";
  const [result, setResult] = useState<{ url: string; opened: boolean }>();
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", business: "", phone: "", product: "", quantity: "", message: "" },
  });

  useEffect(() => {
    if (PRODUCT_OPTIONS.includes(requested)) setValue("product", requested);
  }, [requested, setValue]);

  // To add email or a backend later, send `data` from here before opening WhatsApp.
  const onSubmit = (data: Enquiry) => {
    const url = enquiryUrl(data);
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    setResult({ url, opened: !!tab });
  };

  const field = (name: keyof Enquiry) => ({
    id: name,
    className: "field",
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  const row = (name: keyof Enquiry, label: string, control: React.ReactNode, optional = false) => (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-semibold text-forest">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {control}
      {errors[name] && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-error">
          <CircleAlert size={16} aria-hidden className="mt-0.5 shrink-0" /> {errors[name].message}
        </p>
      )}
    </div>
  );

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2" aria-labelledby="enquiry-title">
      <h3 id="enquiry-title" className="text-3xl sm:col-span-2">Wholesale enquiry</h3>
      {row("name", "Full Name", <input {...field("name")} autoComplete="name" />)}
      {row("business", "Business / Organization", <input {...field("business")} autoComplete="organization" />, true)}
      {row("phone", "Phone Number", <input {...field("phone")} type="tel" autoComplete="tel" />)}
      {row("product", "Product of Interest", (
        <select {...field("product")}>
          <option value="" disabled>Choose a product</option>
          {PRODUCT_OPTIONS.map((p) => <option key={p}>{p}</option>)}
        </select>
      ))}
      <div className="sm:col-span-2">{row("quantity", "Required Quantity", <input {...field("quantity")} placeholder="For example, 5 tonnes or 100 quintals" />)}</div>
      <div className="sm:col-span-2">{row("message", "Message / Requirements", <textarea {...field("message")} rows={4} />)}</div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn w-full">
          <MessageCircle size={20} aria-hidden /> {isSubmitting ? "Preparing your message…" : "Send Enquiry on WhatsApp"}
        </button>
        <p className="mt-3 text-sm text-muted">Your enquiry is sent through WhatsApp. We open it with your details filled in, and you press send.</p>
        <div role="status">
          {result && (
            <div className="mt-5 flex gap-3 rounded-[10px] border border-olive bg-white p-4">
              <CircleCheck size={22} aria-hidden className="mt-0.5 shrink-0 text-olive" />
              <p>
                <strong>{result.opened ? "WhatsApp has opened in a new tab." : "Your browser blocked the new tab."}</strong>{" "}
                {result.opened ? "Press send there to deliver your enquiry. Nothing happened?" : "Your message is ready."}{" "}
                <a href={result.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline underline-offset-4">Open WhatsApp</a>
              </p>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
