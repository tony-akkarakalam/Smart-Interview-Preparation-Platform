import { FileText, Sparkles, UploadCloud } from 'lucide-react';
import { useState } from 'react';
import { api } from '../api/client.js';
import { GlassCard } from '../components/GlassCard.jsx';
import { RippleButton } from '../components/RippleButton.jsx';
import { SkeletonBlock } from '../components/SkeletonBlock.jsx';

export function ResumeUpload({ onQuestionsGenerated }) {
  const [file, setFile] = useState(null);
  const [textResume, setTextResume] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function parseResume() {
    if (!file && !textResume.trim()) return;

    setLoading(true);
    setError('');
    const formData = new FormData();
    if (file) formData.append('resume', file);
    if (textResume.trim()) formData.append('textResume', textResume);

    try {
      const data = await api.parseResume(formData);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.52fr_0.48fr]">
      <section>
        <p className="text-sm font-semibold text-cyan-700 dark:text-cyanline">Resume-Based Question Generator</p>
        <h1 className="mt-1 text-3xl font-black text-gray-950 dark:text-gray-100">Turn your resume into a tailored interview</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-300">
          Upload a PDF or paste resume text. The backend extracts skills and technologies, then creates focused interview questions for your background.
        </p>

        <GlassCard className="mt-5 p-5">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-cyan-500/40 bg-cyan-50 p-8 text-center transition hover:bg-cyan-100 dark:border-cyanline/40 dark:bg-cyanline/[0.08] dark:hover:bg-cyanline/[0.12]">
            <UploadCloud size={36} className="text-cyan-700 dark:text-cyanline" />
            <span className="mt-3 text-lg font-bold text-gray-900 dark:text-gray-100">{file ? file.name : 'Upload PDF or text file'}</span>
            <span className="mt-1 text-sm text-gray-500 dark:text-gray-400">Maximum 3 MB</span>
            <input
              type="file"
              accept=".pdf,.txt,text/plain,application/pdf"
              className="hidden"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
            />
          </label>

          <textarea
            value={textResume}
            onChange={(event) => setTextResume(event.target.value)}
            placeholder="Or paste resume text here..."
            className="field mt-4 min-h-56 w-full resize-y rounded-lg p-4 text-base leading-7 outline-none transition focus:border-cyanline/60 focus:ring-4 focus:ring-cyanline/10"
          />

          {error && <p className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-600 dark:bg-coral/[0.15] dark:text-coral">{error}</p>}

          <div className="mt-4 flex justify-end">
            <RippleButton onClick={parseResume} disabled={loading || (!file && !textResume.trim())}>
              {loading ? <Sparkles size={17} className="animate-pulse" /> : <FileText size={17} />}
              {loading ? 'Parsing' : 'Generate Questions'}
            </RippleButton>
          </div>
        </GlassCard>
      </section>

      <aside>
        <GlassCard className="p-5">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Generated interview set</h2>
          {loading && (
            <div className="mt-5 space-y-3">
              <SkeletonBlock className="h-8 w-2/3" />
              <SkeletonBlock className="h-20 w-full" />
              <SkeletonBlock className="h-20 w-full" />
              <SkeletonBlock className="h-20 w-full" />
            </div>
          )}

          {!loading && !result && (
            <p className="surface mt-4 rounded-lg p-5 text-sm leading-6 text-gray-600 dark:text-gray-300">
              Your extracted skills and generated interview questions will appear here.
            </p>
          )}

          {result && (
            <div className="mt-5 space-y-5">
              <div>
                <p className="mb-2 text-sm font-semibold text-cyan-700 dark:text-cyanline">Detected skills</p>
                <div className="flex flex-wrap gap-2">
                  {(result.skills.length ? result.skills : ['general communication', 'project experience']).map((skill) => (
                    <span key={skill} className="rounded-lg bg-gray-900/[0.08] px-3 py-1.5 text-sm font-bold text-gray-900 dark:bg-white/10 dark:text-gray-100">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {result.questions.map((question, index) => (
                  <div key={question.id} className="surface rounded-lg p-4">
                    <p className="text-xs font-bold uppercase text-rose-600 dark:text-coral">Question {index + 1}</p>
                    <p className="mt-2 text-sm leading-6 text-gray-900 dark:text-gray-100">{question.question}</p>
                  </div>
                ))}
              </div>

              <RippleButton className="w-full" onClick={() => onQuestionsGenerated(result.questions)}>
                Practice These Questions
              </RippleButton>
            </div>
          )}
        </GlassCard>
      </aside>
    </div>
  );
}
