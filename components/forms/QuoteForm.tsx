'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { PRODUCTS } from '@/content/products';
import { MagneticButton } from '@/components/ui/MagneticButton';

const quoteSchema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  company: z.string().min(2, 'Please enter your company name'),
  phone: z.string().min(8, 'Please enter a valid phone or mobile number'),
  email: z.string().email('Please enter a valid work email address'),
  productType: z.string().min(1, 'Please select a product type'),
  quantity: z.string().min(1, 'Please enter estimated order quantity'),
  dimensions: z.string().optional(),
  message: z.string().min(10, 'Please share brief specs (board, ply, or finish)'),
  websiteHoney: z.string().max(0).optional(),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

interface QuoteFormProps {
  defaultProduct?: string;
  compact?: boolean;
  darkSurface?: boolean;
}

export function QuoteForm({
  defaultProduct = '',
  compact = false,
  darkSurface = false,
}: QuoteFormProps) {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [formLoadedAt] = useState<number>(() => Date.now());

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      productType: defaultProduct,
      websiteHoney: '',
    },
  });

  const labelClass = darkSurface
    ? 'block text-xs font-semibold uppercase tracking-wider text-accent mb-1.5'
    : 'block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5';

  const inputClass = darkSurface
    ? 'w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-accent focus:outline-none'
    : 'w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-grey/70 focus:border-accent focus:outline-none';

  const errorClass = 'mt-1 text-xs text-accent';

  async function onSubmit(data: QuoteFormValues) {
    setServerError(null);
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined) formData.append(key, value);
      });
      formData.append('submittedAfterMs', String(Date.now() - formLoadedAt));
      if (selectedFile) {
        formData.append('artworkFile', selectedFile);
      }

      const res = await fetch('/api/quote', {
        method: 'POST',
        body: formData,
      });

      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || 'Unable to submit enquiry. Please call +91 4344 653 141.');
        return;
      }

      router.push(`/contact/thank-you?ref=${encodeURIComponent(json.referenceId || 'IWP')}`);
    } catch {
      setServerError('Network error while submitting. Please try again or call +91 4344 653 141.');
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteHoney">Leave blank</label>
        <input id="websiteHoney" type="text" tabIndex={-1} autoComplete="off" {...register('websiteHoney')} />
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="quote-name" className={labelClass}>
            Your Name *
          </label>
          <input
            id="quote-name"
            type="text"
            placeholder="e.g., Ramesh Kumar"
            className={inputClass}
            {...register('name')}
          />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="quote-company" className={labelClass}>
            Company Name *
          </label>
          <input
            id="quote-company"
            type="text"
            placeholder="e.g., Precision Components Pvt Ltd"
            className={inputClass}
            {...register('company')}
          />
          {errors.company && <p className={errorClass}>{errors.company.message}</p>}
        </div>

        <div>
          <label htmlFor="quote-phone" className={labelClass}>
            Phone / Mobile *
          </label>
          <input
            id="quote-phone"
            type="tel"
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
            {...register('phone')}
          />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="quote-email" className={labelClass}>
            Work Email *
          </label>
          <input
            id="quote-email"
            type="email"
            placeholder="procurement@company.com"
            className={inputClass}
            {...register('email')}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="quote-product" className={labelClass}>
            Product Type *
          </label>
          <select id="quote-product" className={inputClass} {...register('productType')}>
            <option value="">Select packaging product</option>
            {PRODUCTS.map((p) => (
              <option key={p.slug} value={p.name} className="text-ink bg-surface">
                {p.name}
              </option>
            ))}
            <option value="Custom / Multiple Products" className="text-ink bg-surface">
              Custom / Multiple Products
            </option>
          </select>
          {errors.productType && <p className={errorClass}>{errors.productType.message}</p>}
        </div>

        <div>
          <label htmlFor="quote-quantity" className={labelClass}>
            Estimated Quantity *
          </label>
          <input
            id="quote-quantity"
            type="text"
            placeholder="e.g., 5,000 boxes / month"
            className={inputClass}
            {...register('quantity')}
          />
          {errors.quantity && <p className={errorClass}>{errors.quantity.message}</p>}
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="quote-dimensions" className={labelClass}>
            Size / Dimensions (L × W × H)
          </label>
          <input
            id="quote-dimensions"
            type="text"
            placeholder="e.g., 240 × 160 × 90 mm (or attach dieline)"
            className={inputClass}
            {...register('dimensions')}
          />
        </div>

        <div>
          <label htmlFor="quote-file" className={labelClass}>
            Artwork / Dieline / Sample (PDF, AI, JPG, max 10MB)
          </label>
          <label
            htmlFor="quote-file"
            className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-dashed px-3.5 py-2.5 text-xs ${
              darkSurface
                ? 'border-white/25 bg-white/10 text-white/80 hover:border-accent'
                : 'border-line bg-milk text-grey hover:border-accent'
            }`}
          >
            <span className="truncate">
              {selectedFile ? selectedFile.name : 'Attach PDF, CAD dieline, or box photo'}
            </span>
            {selectedFile ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            ) : (
              <Upload className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
            )}
          </label>
          <input
            id="quote-file"
            type="file"
            accept=".pdf,.ai,.eps,.png,.jpg,.jpeg,.zip"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              if (file && file.size > 10 * 1024 * 1024) {
                setServerError('Attached file exceeds 10MB limit. Please share a smaller file or link.');
                return;
              }
              setServerError(null);
              setSelectedFile(file);
            }}
          />
        </div>
      </div>

      <div>
        <label htmlFor="quote-message" className={labelClass}>
          Specifications &amp; Delivery Location *
        </label>
        <textarea
          id="quote-message"
          rows={compact ? 3 : 4}
          placeholder="Mention board GSM or ply (3-ply/5-ply), finish (lamination, foil, spot UV), and delivery location (e.g., Hosur SIPCOT, Bengaluru)."
          className={inputClass}
          {...register('message')}
        />
        {errors.message && <p className={errorClass}>{errors.message.message}</p>}
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2 border border-red-400/50 bg-red-950/20 p-3 text-xs text-red-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <MagneticButton
          type="submit"
          variant="accent"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting Enquiry…' : 'Request Packaging Quote'}
        </MagneticButton>
        <p className={`text-xs ${darkSurface ? 'text-white/65' : 'text-grey'}`}>
          Direct technical response from our Hosur team.
        </p>
      </div>
    </form>
  );
}
