import { memo } from 'react'
import { ArrowLeft, Download, FileText } from 'lucide-react'

interface CVPageProps {
  onBack: () => void
}

export const CVPage = memo(function CVPage({ onBack }: CVPageProps) {
  return (
    <div
      className="flex flex-col min-h-screen"
      style={{ background: 'rgba(4,12,22,0.85)', backdropFilter: 'blur(8px)' }}
    >
      {/* Page header */}
      <header
        className="flex items-center justify-between px-6 py-3 sticky top-0 z-50 border-b"
        style={{
          background: 'linear-gradient(180deg, rgba(5,14,26,0.72) 0%, rgba(5,14,26,0.56) 100%)',
          backdropFilter: 'blur(28px) saturate(1.5)',
          WebkitBackdropFilter: 'blur(28px) saturate(1.5)',
          borderBottomColor: 'rgba(100,200,230,0.14)',
        }}
      >
        {/* Left: back + title */}
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-text-secondary text-sm font-medium hover:text-accent-light transition-all"
            style={{
              background: 'rgba(15,35,55,0.40)',
              border: '1px solid rgba(100,200,230,0.20)',
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Builder
          </button>

          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', boxShadow: '0 4px 12px rgba(139,92,246,0.35)' }}
            >
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-text-primary leading-tight">Curriculum Vitae</h1>
              <p className="text-[10px] text-text-muted">Imtiaz — Frontend Engineer</p>
            </div>
          </div>
        </div>

        {/* Right: download */}
        <a
          href="/Imtiaz_frontend_vivasoft.pdf"
          download
          className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-white text-xs font-semibold transition-all hover:opacity-90 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
            boxShadow: '0 4px 14px rgba(139,92,246,0.30)',
          }}
        >
          <Download className="w-3.5 h-3.5" />
          Download PDF
        </a>
      </header>

      {/* PDF Viewer */}
      <div className="flex-1 flex flex-col items-center px-4 py-6 gap-4">
        {/* Info card */}
        <div
          className="w-full max-w-4xl rounded-xl px-5 py-3 flex items-center gap-3"
          style={{
            background: 'rgba(139,92,246,0.08)',
            border: '1px solid rgba(139,92,246,0.20)',
          }}
        >
          <div
            className="w-2 h-2 rounded-full shrink-0"
            style={{ background: '#8b5cf6' }}
          />
          <p className="text-xs text-text-muted">
            Viewing <span className="text-text-secondary font-medium">Imtiaz_frontend_vivasoft.pdf</span>
            {' '}— use the Download button above to save a local copy.
          </p>
        </div>

        {/* Embedded PDF */}
        <div
          className="w-full max-w-4xl rounded-2xl overflow-hidden flex-1"
          style={{
            border: '1px solid rgba(100,200,230,0.14)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
            minHeight: '80vh',
          }}
        >
          <embed
            src="/Imtiaz_frontend_vivasoft.pdf#toolbar=1&navpanes=0&scrollbar=1"
            type="application/pdf"
            className="w-full"
            style={{ height: '80vh', minHeight: 600 }}
          />
        </div>

        {/* Fallback for browsers that can't embed PDFs */}
        <noscript>
          <p className="text-text-muted text-sm">
            Your browser does not support embedded PDFs.{' '}
            <a
              href="/Imtiaz_frontend_vivasoft.pdf"
              className="text-accent underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the PDF directly.
            </a>
          </p>
        </noscript>
      </div>
    </div>
  )
})
