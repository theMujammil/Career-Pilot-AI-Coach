import { getResume } from "@/actions/resume";
import { getCoverLetters } from "@/actions/cover-letter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  FileText, 
  MoreVertical, 
  Clock,
  PenBox,
} from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

export default async function DashboardPage() {
  const [resume, coverLetters] = await Promise.all([
    getResume(),
    getCoverLetters(),
  ]);

  return (
    <div className="space-y-12 pb-20">
      {/* ─── RESUMES SECTION ─── */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Resumes</h2>
            <p className="text-xs text-muted-foreground font-medium">Manage and refine your professional profiles</p>
          </div>
          <Button variant="ghost" size="sm" className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] hover:text-blue-600 transition-colors">
            All Resumes ▾
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Create New Resume Card */}
          <Link href="/resume">
            <Card className="h-[280px] border-2 border-dashed border-gray-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-900/5 transition-all cursor-pointer flex flex-col items-center justify-center gap-4 bg-transparent group rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-muted flex items-center justify-center group-hover:bg-blue-600 group-hover:rotate-90 transition-all duration-500 shadow-sm border border-gray-100 dark:border-white/10">
                <Plus className="w-7 h-7 text-gray-300 group-hover:text-white transition-colors" />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">Create New Resume</p>
                <p className="text-[11px] text-gray-400 font-medium mt-0.5">Start from scratch with AI</p>
              </div>
            </Card>
          </Link>

          {/* Existing Resume Card */}
          {resume && (
            <Link href="/resume">
              <Card className="h-[280px] overflow-hidden flex flex-col group relative bg-white dark:bg-card border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 rounded-3xl">
                <div className="flex-1 bg-[#F8FAFC] dark:bg-muted/10 relative overflow-hidden p-6">
                  <div className="space-y-3 opacity-30 dark:opacity-20">
                    <div className="h-3 w-2/5 bg-gray-400 rounded-sm" />
                    <div className="h-1.5 w-full bg-gray-300 rounded-sm mt-4" />
                    <div className="h-1.5 w-full bg-gray-300 rounded-sm" />
                    <div className="h-1.5 w-4/5 bg-gray-300 rounded-sm" />
                    <div className="h-1.5 w-full bg-gray-300 rounded-sm mt-3" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <Button variant="default" size="sm" className="rounded-full font-bold shadow-xl bg-blue-600 hover:bg-blue-700 px-6 py-5 transition-all hover:scale-105 active:scale-95">
                      View & Edit
                    </Button>
                  </div>
                </div>
                <div className="p-5 border-t border-gray-50 dark:border-white/5 flex items-center justify-between bg-white dark:bg-card">
                  <div className="min-w-0 pr-2">
                    <h4 className="font-bold text-gray-900 dark:text-white truncate text-sm">{resume.title || "Master Resume"}</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1">
                      Updated {formatDistanceToNow(new Date(resume.updatedAt))} ago
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-300 hover:bg-gray-50 dark:hover:bg-muted rounded-xl flex-shrink-0">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </Link>
          )}
        </div>
      </div>

      {/* ─── COVER LETTERS SECTION ─── */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Cover Letters</h2>
            <p className="text-xs text-muted-foreground font-medium">Tailored letters for your job applications</p>
          </div>
          <Link href="/ai-cover-letter">
            <Button variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 font-bold px-4 py-2 rounded-xl transition-all text-[11px] tracking-tight">
              View All History →
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Create New Cover Letter Card */}
          <Link href="/ai-cover-letter">
            <Card className="h-[280px] border-2 border-dashed border-gray-200 dark:border-white/10 hover:border-purple-400 dark:hover:border-purple-500 hover:bg-purple-50/30 dark:hover:bg-purple-900/5 transition-all cursor-pointer flex flex-col items-center justify-center gap-4 bg-transparent group rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-muted flex items-center justify-center group-hover:bg-purple-600 group-hover:-rotate-90 transition-all duration-500 shadow-sm border border-gray-100 dark:border-white/10">
                <PenBox className="w-7 h-7 text-gray-300 group-hover:text-white transition-colors" />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">Create Cover Letter</p>
                <p className="text-[11px] text-gray-400 font-medium mt-0.5">Job-specific AI generation</p>
              </div>
            </Card>
          </Link>

          {/* Recent Cover Letters */}
          {coverLetters && coverLetters.slice(0, 3).map((letter) => (
            <Card key={letter.id} className="h-[280px] bg-white dark:bg-card border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl group flex flex-col h-full overflow-hidden">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-5">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-2xl group-hover:bg-blue-600 transition-colors duration-500">
                    <FileText className="w-5 h-5 text-blue-600 group-hover:text-white" />
                  </div>
                  <span className="text-[9px] bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400 px-3 py-1 rounded-full font-black uppercase tracking-widest border border-green-100 dark:border-transparent transition-all">{letter.status}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-900 dark:text-white truncate group-hover:text-blue-600 transition-colors text-lg mb-1">{letter.jobTitle}</h4>
                  <p className="text-xs text-gray-400 font-medium truncate">{letter.companyName}</p>
                </div>
                <div className="flex items-center justify-between pt-5 mt-auto border-t border-gray-50 dark:border-white/5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> {formatDistanceToNow(new Date(letter.createdAt))} ago</span>
                  <Link href={`/ai-cover-letter/${letter.id}`}>
                    <Button variant="ghost" size="sm" className="h-auto px-4 py-2 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:text-blue-600 font-black transition-all">View</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
