import { useMemo, useState } from 'react';
import { Check, Copy, Download, FileCode2, FolderOpen } from 'lucide-react';
import { ALL_ANDROID_FILES } from '../data/androidProjectFiles';
import type { AndroidFileEntry } from '../types/timetable';

interface AndroidCodeViewProps {
  onDownloadZip: () => void;
  downloading: boolean;
}

const LANGUAGE_LABELS: Record<AndroidFileEntry['language'], string> = {
  kotlin: 'Kotlin',
  java: 'Java',
  xml: 'XML',
  gradle: 'Gradle KTS',
  yaml: 'GitHub Actions YAML',
  markdown: 'Markdown',
  properties: 'Config',
};

const GIT_COMMANDS = `git init
git add .
git commit -m "Initial commit: Student Timetable App by Do Ngoc Hai"
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan>/student-timetable-android.git
git push -u origin main`;

export function AndroidCodeView({ onDownloadZip, downloading }: AndroidCodeViewProps) {
  const [selectedPath, setSelectedPath] = useState(
    ALL_ANDROID_FILES.find((f) => f.name === 'MainActivity.kt')?.path || ALL_ANDROID_FILES[0].path
  );
  const [langFilter, setLangFilter] = useState<'all' | 'kotlin' | 'java' | 'xml' | 'config'>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredFiles = useMemo(() => {
    return ALL_ANDROID_FILES.filter((file) => {
      if (langFilter === 'all') return true;
      if (langFilter === 'config') {
        return ['gradle', 'yaml', 'markdown', 'properties'].includes(file.language);
      }
      return file.language === langFilter;
    });
  }, [langFilter]);

  const activeFile = useMemo(() => {
    return (
      filteredFiles.find((f) => f.path === selectedPath) ||
      ALL_ANDROID_FILES.find((f) => f.path === selectedPath) ||
      filteredFiles[0] ||
      ALL_ANDROID_FILES[0]
    );
  }, [filteredFiles, selectedPath]);

  const groupedFolders = useMemo(() => {
    const map = new Map<string, AndroidFileEntry[]>();
    for (const file of filteredFiles) {
      const existing = map.get(file.folder) || [];
      existing.push(file);
      map.set(file.folder, existing);
    }
    return Array.from(map.entries());
  }, [filteredFiles]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const javaCount = ALL_ANDROID_FILES.filter((f) => f.language === 'java').length;
  const ktCount = ALL_ANDROID_FILES.filter((f) => f.language === 'kotlin').length;
  const xmlCount = ALL_ANDROID_FILES.filter((f) => f.language === 'xml').length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Mã nguồn Android Studio
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            <span className="tabular-nums">{ktCount} tệp Kotlin</span>
            <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <span className="tabular-nums">{javaCount} tệp Java</span>
            <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <span className="tabular-nums">{xmlCount} tệp XML</span>
            <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <span>Gradle KTS &amp; GitHub Actions</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onDownloadZip}
          disabled={downloading}
          className="bg-accent ring-accent inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold text-white transition-colors disabled:opacity-60 whitespace-nowrap"
        >
          <Download className="h-4 w-4" />
          <span>{downloading ? 'Đang đóng gói...' : 'Tải trọn bộ dự án (.ZIP)'}</span>
        </button>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1 sm:w-fit dark:bg-slate-800">
        {(
          [
            { key: 'all', label: 'Tất cả' },
            { key: 'kotlin', label: 'Kotlin (.kt)' },
            { key: 'java', label: 'Java (.java)' },
            { key: 'xml', label: 'XML' },
            { key: 'config', label: 'Gradle & GitHub' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setLangFilter(tab.key)}
            className={`ring-accent h-9 shrink-0 rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              langFilter === tab.key
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* IDE split code browser */}
      <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
        {/* File Tree */}
        <div className="max-h-[340px] overflow-y-auto border-b border-slate-200 bg-slate-50/70 p-3 lg:col-span-4 lg:max-h-[620px] lg:border-r lg:border-b-0 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="space-y-4">
            {groupedFolders.map(([folder, files]) => (
              <div key={folder}>
                <div className="flex items-center gap-1.5 px-2 pb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <FolderOpen className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{folder}</span>
                </div>
                <div className="space-y-0.5">
                  {files.map((file) => {
                    const active = activeFile.path === file.path;
                    return (
                      <button
                        key={file.path}
                        type="button"
                        onClick={() => setSelectedPath(file.path)}
                        className={`ring-accent flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                          active
                            ? 'bg-accent-soft text-accent font-semibold'
                            : 'text-slate-700 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-75" />
                          <span className="truncate font-mono">{file.name}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Code Editor Pane */}
        <div className="flex min-w-0 flex-col lg:col-span-8">
          <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="truncate font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {activeFile.path}
                </span>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {LANGUAGE_LABELS[activeFile.language]}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {activeFile.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(activeFile.path, activeFile.content)}
              className="ring-accent inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {copiedKey === activeFile.path ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Sao chép tệp</span>
                </>
              )}
            </button>
          </div>

          <div className="max-h-[540px] overflow-auto bg-slate-950 p-5 text-[12.5px] leading-relaxed text-slate-100">
            <pre className="font-mono whitespace-pre">
              <code>{activeFile.content}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* GitHub & Android Studio Build Steps */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            01. Mở và xuất file APK bằng Android Studio
          </h2>
          <ol className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <li>1. Nhấn nút <strong className="text-slate-900 dark:text-slate-100">Tải trọn bộ dự án (.ZIP)</strong> để xuất mã nguồn kèm toàn bộ lịch học bạn vừa thêm.</li>
            <li>2. Giải nén thư mục <code className="font-mono text-xs text-slate-800 dark:text-slate-200">StudentTimetableApp</code>.</li>
            <li>3. Mở Android Studio, chọn <strong className="text-slate-900 dark:text-slate-100">Open</strong> và trỏ vào thư mục vừa giải nén.</li>
            <li>4. Chờ đồng bộ Gradle (JDK 17, compileSdk 35), sau đó chọn <strong className="text-slate-900 dark:text-slate-100">Build → Build Bundle(s) / APK(s) → Build APK(s)</strong>.</li>
          </ol>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              02. Đẩy lên GitHub &amp; Build APK tự động
            </h2>
            <button
              type="button"
              onClick={() => handleCopy('git', GIT_COMMANDS)}
              className="ring-accent inline-flex h-8 shrink-0 items-center gap-1 rounded-md px-2.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {copiedKey === 'git' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Đã chép</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Chép lệnh</span>
                </>
              )}
            </button>
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Gói tải về đã đính kèm workflow <code className="font-mono text-xs text-slate-800 dark:text-slate-200">.github/workflows/build-apk.yml</code> để GitHub tự tạo <code className="font-mono text-xs text-slate-800 dark:text-slate-200">app-debug.apk</code>.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-100">
            <code>{GIT_COMMANDS}</code>
          </pre>
        </section>
      </div>
    </div>
  );
}
