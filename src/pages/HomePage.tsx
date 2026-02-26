import React, { useState, useRef, useCallback, useMemo } from 'react';
import { useDropzone } from 'react-dropzone';
import { useReactToPrint } from 'react-to-print';
import { Upload, Trash2, FileText, Languages, Download, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster, toast } from 'sonner';
import { MarkdownPreview } from '@/components/MarkdownPreview';
import { translations, detectDirection, type Lang } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
export function HomePage() {
  const [content, setContent] = useState<string>('');
  const [lang, setLang] = useState<Lang>('en');
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isMobile = useIsMobile();
  const t = translations[lang];
  const contentDir = useMemo(() => detectDirection(content), [content]);
  const printOptions = useMemo(() => ({
    contentRef: previewRef,
    documentTitle: `MD_Press_${new Date().toISOString().split('T')[0]}`,
    onBeforePrint: async () => {
      // Small delay to ensure styles and fonts are ready for the print engine
      await new Promise((resolve) => setTimeout(resolve, 250));
    },
    onAfterPrint: () => {
      toast.success(lang === 'en' ? 'PDF Export Successful' : 'خروجی PDF با ��وفقیت گرفته شد');
    },
    onPrintError: (errorLocation: unknown, error: Error) => {
      console.error('Print failed:', errorLocation, error);
      toast.error(lang === 'en' ? 'Export failed. Please try again.' : 'خطا در تهیه خروجی. دوباره تلاش کنید.');
    }
  }), [lang]);
  const handlePrint = useReactToPrint(printOptions);
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setContent(reader.result as string);
        toast.success(lang === 'en' ? 'Markdown file imported' : 'فایل مارک‌داون وارد شد');
      };
      reader.readAsText(file);
    }
  }, [lang]);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/markdown': ['.md'], 'text/plain': ['.txt'] },
    noClick: true,
  });
  const toggleLang = () => {
    setLang(prev => (prev === 'en' ? 'fa' : 'en'));
  };
  const clearContent = () => {
    if (content.length === 0) return;
    setContent('');
    toast.info(lang === 'en' ? 'Workspace reset' : 'میز کار بازنشانی شد');
  };
  const triggerUpload = () => {
    fileInputRef.current?.click();
  };
  const EditorPane = (
    <section className="flex-1 border-r flex flex-col min-h-0 bg-background/40">
      <div className="bg-muted/50 px-6 py-2.5 text-[10px] uppercase tracking-[0.25em] font-black text-muted-foreground/80 border-b flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary/60 animate-pulse" />
          {t.editor}
        </div>
        <span className="tabular-nums font-mono">{content.length} chars</span>
      </div>
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={t.placeholder}
        className="flex-1 resize-none rounded-none border-none focus-visible:ring-0 p-6 md:p-8 font-mono text-sm leading-relaxed bg-transparent placeholder:text-muted-foreground/30 focus:outline-none"
      />
    </section>
  );
  const PreviewPane = (
    <section className="flex-1 bg-muted/15 overflow-y-auto py-8 md:py-16 px-4 flex justify-center scroll-smooth scrollbar-thin">
      <div className="w-full max-w-[210mm] transition-all duration-700 ease-in-out transform">
         <MarkdownPreview
           ref={previewRef}
           content={content || `# ${t.title}\n\n*${t.placeholder}*`}
           direction={contentDir}
         />
      </div>
    </section>
  );
  return (
    <div
      className={cn(
        "h-screen flex flex-col bg-background text-foreground transition-colors duration-500 overflow-hidden",
        lang === 'fa' && "font-estedad"
      )}
      dir={t.direction}
      {...getRootProps()}
    >
      <input {...getInputProps()} ref={fileInputRef} />
      <header className="h-16 border-b flex items-center shrink-0 bg-card/80 backdrop-blur-md sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center group-hover:bg-primary/25 transition-all duration-300 transform group-hover:scale-105">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div className="flex flex-col">
              <h1 className="font-extrabold text-lg leading-none tracking-tight">{t.title}</h1>
              <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-[0.15em] mt-1 opacity-80">Lite Edition</span>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLang}
              className="gap-2 h-10 px-3 sm:px-4 hover:bg-accent transition-all active:scale-95 font-bold"
            >
              <Languages className="w-4 h-4 text-primary" />
              <span className="text-xs">{t.language}</span>
            </Button>
            <ThemeToggle className="static h-10 w-10 shadow-sm border border-border/40" />
          </div>
        </div>
      </header>
      <div className="border-b bg-muted/30 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={triggerUpload}
              className="gap-2 border-dashed border-primary/30 hover:border-primary/60 transition-all bg-background/50 h-9 sm:h-10"
            >
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-wide">{t.upload}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearContent}
              disabled={!content}
              className="gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors h-9 sm:h-10"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-wide">{t.clear}</span>
            </Button>
          </div>
          <Button
            onClick={() => handlePrint()}
            disabled={!content}
            className="gap-2 shadow-xl shadow-primary/20 px-4 sm:px-8 h-9 sm:h-10 transition-all hover:translate-y-[-2px] active:translate-y-[1px] font-bold"
          >
            <Download className="w-4 h-4" />
            <span className="text-xs uppercase tracking-widest">{t.convert}</span>
          </Button>
        </div>
      </div>
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative w-full">
        {isDragActive && (
          <div className="absolute inset-0 z-50 bg-primary/10 border-4 border-dashed border-primary/50 flex flex-col items-center justify-center backdrop-blur-md animate-in fade-in zoom-in duration-300">
            <div className="bg-background p-10 rounded-full shadow-2xl mb-6 border border-primary/20">
              <Upload className="w-16 h-16 text-primary animate-bounce" />
            </div>
            <p className="text-2xl font-black tracking-tight text-primary drop-shadow-sm">{t.upload}...</p>
          </div>
        )}
        {isMobile ? (
          <Tabs defaultValue="editor" className="flex-1 flex flex-col w-full h-full">
            <div className="bg-muted/40 border-b px-4 py-2 shrink-0">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="editor" className="text-xs uppercase tracking-widest font-bold">{t.editor}</TabsTrigger>
                <TabsTrigger value="preview" className="text-xs uppercase tracking-widest font-bold">{t.preview}</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="editor" className="flex-1 overflow-hidden m-0 p-0 focus-visible:ring-0">
              {EditorPane}
            </TabsContent>
            <TabsContent value="preview" className="flex-1 overflow-hidden m-0 p-0 focus-visible:ring-0">
              {PreviewPane}
            </TabsContent>
          </Tabs>
        ) : (
          <>
            {EditorPane}
            {PreviewPane}
          </>
        )}
      </main>
      <div className="fixed bottom-6 left-6 pointer-events-none opacity-10 hidden lg:block">
        <Sparkles className="w-6 h-6 text-primary" />
      </div>
      <Toaster richColors position="bottom-right" closeButton />
    </div>
  );
}