"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { departments } from "@/content/departments";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().optional(),
  department: z.string().optional(),
  message: z.string().min(20, "Please provide at least 20 characters"),
  company: z.string().max(0, "Spam detected").optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm({ variant = "contact" }: { variant?: "contact" | "feedback" }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit() {
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("done");
    reset();
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-success/25 bg-success/5 p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-success" />
        <h3 className="text-lg font-semibold">
          {variant === "feedback" ? "Feedback submitted" : "Message sent"}
        </h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Thank you for reaching out. Our team typically responds within two business days.
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")} className="mt-2">
          Submit another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-name">Full name</Label>
          <Input id="contact-name" placeholder="Jane Doe" {...register("name")} aria-invalid={!!errors.name} />
          {errors.name && <p className="text-xs text-danger">{errors.name.message}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-email">Email</Label>
          <Input id="contact-email" type="email" placeholder="you@example.com" {...register("email")} aria-invalid={!!errors.email} />
          {errors.email && <p className="text-xs text-danger">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-phone">Phone (optional)</Label>
          <Input id="contact-phone" type="tel" placeholder="+992 __ ___ __ __" {...register("phone")} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-department">
            {variant === "feedback" ? "Related service (optional)" : "Department (optional)"}
          </Label>
          <Select onValueChange={() => {}}>
            <SelectTrigger id="contact-department">
              <SelectValue placeholder="Select a department" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((d) => (
                <SelectItem key={d.slug} value={d.slug}>
                  {d.shortName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="contact-message">
          {variant === "feedback" ? "Your feedback or complaint" : "Message"}
        </Label>
        <Textarea
          id="contact-message"
          rows={5}
          placeholder={
            variant === "feedback"
              ? "Tell us about your experience…"
              : "How can we help?"
          }
          {...register("message")}
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="text-xs text-danger">{errors.message.message}</p>}
      </div>

      {/* Honeypot field for basic spam protection — hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <Button type="submit" size="lg" disabled={status === "loading"} className="self-start">
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> {variant === "feedback" ? "Submit feedback" : "Send message"}
          </>
        )}
      </Button>
      <p className="text-xs text-muted-foreground">
        This form is protected against spam. By submitting, you agree to our{" "}
        <a href="/privacy" className="underline underline-offset-2 hover:text-primary">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
