'use client'
import { useRef, useCallback } from 'react'
import { useFormContext } from 'react-hook-form'
import { Download, Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { formatDate } from '@/lib/utils/helpers'
import type { Resume } from '@/lib/validations/resume'

export function ResumePreview() {
  const { watch } = useFormContext<Resume>()
  const data = watch()
  const printRef = useRef<HTMLDivElement>(null)

  const handlePrint = useCallback(() => {
    const content = printRef.current
    if (!content) return

    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${data.title ?? 'My CV'}</title>
          <link rel="preconnect" href="https://fonts.googleapis.com">
          <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
          <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body { font-family: 'DM Sans', sans-serif; font-size: 13px; color: #1a1a1a; line-height: 1.6; padding: 40px; }
            h1, h2, h3 { font-family: 'Playfair Display', serif; }
            @page { margin: 0.75in; }
          </style>
        </head>
        <body>${content.innerHTML}</body>
      </html>
    `)
    printWindow.document.close()
    printWindow.focus()
    setTimeout(() => { printWindow.print(); printWindow.close() }, 500)
  }, [data.title])

  const p = data.personal_info

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 no-print">
        <h3 className="font-display text-base font-semibold text-navy-900">Preview</h3>
        <Button type="button" size="sm" variant="secondary" leftIcon={<Download className="w-3.5 h-3.5" />} onClick={handlePrint}>
          Export PDF
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto rounded-2xl border border-navy-900/10 bg-white shadow-card-lg">
        <div ref={printRef} className="p-8 min-h-full font-body text-[#1a1a1a] text-[13px] leading-relaxed">
          {/* Header */}
          <div className="border-b-2 border-navy-900 pb-4 mb-5">
            <h1 className="font-display text-2xl font-semibold text-navy-900 leading-tight">
              {p?.full_name || 'Your Name'}
            </h1>
            <p className="text-teal-600 font-medium text-sm mt-0.5">
              {p?.title}{p?.specialty && p?.title ? ` · ${p.specialty}` : p?.specialty}
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[11px] text-gray-500">
              {p?.email    && <span className="flex items-center gap-1"><Mail      className="w-3 h-3" />{p.email}</span>}
              {p?.phone    && <span className="flex items-center gap-1"><Phone     className="w-3 h-3" />{p.phone}</span>}
              {(p?.city || p?.state) && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{[p.city, p.state].filter(Boolean).join(', ')}</span>}
              {p?.linkedin_url && <span className="flex items-center gap-1"><Linkedin className="w-3 h-3" />{p.linkedin_url.replace('https://', '')}</span>}
              {p?.website_url  && <span className="flex items-center gap-1"><Globe    className="w-3 h-3" />{p.website_url.replace('https://', '')}</span>}
            </div>
          </div>

          {p?.summary && (
            <Section title="Summary">
              <p className="text-gray-600">{p.summary}</p>
            </Section>
          )}

          {(data.experiences ?? []).length > 0 && (
            <Section title="Clinical Experience">
              {(data.experiences ?? []).map((exp, i) => (
                <div key={i} className="mb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-navy-900">{exp.position}</p>
                      <p className="text-teal-600">{exp.institution}{exp.department ? ` · ${exp.department}` : ''}</p>
                    </div>
                    <p className="text-gray-400 text-[11px] text-right whitespace-nowrap ml-4">
                      {exp.start_date && formatDate(exp.start_date + '-01', 'MMM yyyy')}
                      {' – '}
                      {exp.is_current ? 'Present' : exp.end_date ? formatDate(exp.end_date + '-01', 'MMM yyyy') : ''}
                    </p>
                  </div>
                  {exp.description && <p className="text-gray-600 mt-1">{exp.description}</p>}
                </div>
              ))}
            </Section>
          )}

          {(data.educations ?? []).length > 0 && (
            <Section title="Education & Training">
              {(data.educations ?? []).map((edu, i) => (
                <div key={i} className="mb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-navy-900">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                      <p className="text-teal-600">{edu.institution}</p>
                    </div>
                    <p className="text-gray-400 text-[11px]">
                      {edu.start_date && formatDate(edu.start_date + '-01', 'MMM yyyy')}
                      {' – '}
                      {edu.is_current ? 'Present' : edu.end_date ? formatDate(edu.end_date + '-01', 'MMM yyyy') : ''}
                    </p>
                  </div>
                  {edu.honors && <p className="text-gray-500 mt-0.5">{edu.honors}</p>}
                </div>
              ))}
            </Section>
          )}

          {(data.skills ?? []).length > 0 && (
            <Section title="Skills & Competencies">
              <div className="flex flex-wrap gap-1.5">
                {(data.skills ?? []).map((skill, i) => (
                  <span key={i} className="text-[11px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                    {skill.name}
                  </span>
                ))}
              </div>
            </Section>
          )}
        </div>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h2 className="font-display text-[13px] font-bold uppercase tracking-widest text-navy-900 border-b border-gray-200 pb-1 mb-3">
        {title}
      </h2>
      {children}
    </div>
  )
}
