import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  PenLine,
  MessageSquare,
  BarChart2,
  LayoutDashboard,
  ChevronRight,
  Lightbulb,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Star,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const guides = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    color: "blue",
    title: "My Dashboard",
    tagline: "Your career command centre",
    image: "/guides/insights.png",
    steps: [
      { title: "Overview at a Glance", desc: "After logging in, you land on your Dashboard. Here you can see all your Resumes and recent Cover Letters in one place — no hunting around." },
      { title: "Create a New Resume", desc: "Click the dashed '+' card on the left of the Resumes section. You'll be taken to the AI-powered resume builder instantly." },
      { title: "Open an Existing Resume", desc: "Hover over your resume card and click 'Open resume to start' to jump straight back into editing." },
      { title: "View Cover Letters", desc: "Scroll down to see your 3 most recent Cover Letters. Click 'View all →' to see the full history." },
    ],
    tip: "The dashboard is your starting point — keep it bookmarked at /dashboard for quick access.",
  },
  {
    id: "resume",
    icon: FileText,
    color: "indigo",
    title: "Build Resume",
    tagline: "AI-powered professional resume builder",
    image: "/guides/resume.png",
    steps: [
      { title: "Start the Builder", desc: "Click 'BUILD RESUME' in the sidebar or the '+' create card on the Dashboard. The editor opens immediately." },
      { title: "Use the AI Editor", desc: "Write your resume content in Markdown format. Use the toolbar for quick formatting — headings, bullet points, bold text, and more." },
      { title: "Generate with AI", desc: "Click the AI Generate button to have CareerPilot Ai write or improve a section based on your profile and industry data." },
      { title: "Save Your Work", desc: "Your changes auto-save. You have one Master Resume that is updated each time. Download or copy the content as needed." },
    ],
    tip: "Fill in your profile (Industry + Skills in Onboarding) first — the AI uses this data to generate hyper-relevant content for you.",
  },
  {
    id: "cover-letter",
    icon: PenLine,
    color: "purple",
    title: "Cover Letters",
    tagline: "AI-generated, job-specific cover letters",
    image: "/guides/cover-letter.png",
    steps: [
      { title: "Open Cover Letter Generator", desc: "Click 'COVER LETTERS' in the sidebar. You'll see your history and the option to create a new one." },
      { title: "Enter Job Details", desc: "Fill in the Company Name, Job Title, and optionally paste the full Job Description for the best results." },
      { title: "AI Generates Your Letter", desc: "Hit Generate and in seconds you'll have a polished, professional cover letter tailored to that specific role." },
      { title: "Review and Save", desc: "Edit the generated letter in the editor. Once happy, it saves automatically. Each cover letter is stored in your history." },
    ],
    tip: "The more detailed your job description input, the better the AI can tailor your cover letter. Always paste the full JD if you have it!",
  },
  {
    id: "interview",
    icon: MessageSquare,
    color: "green",
    title: "Interview Prep",
    tagline: "Practice makes perfect",
    image: "/guides/interview.png",
    steps: [
      { title: "Start Interview Prep", desc: "Click 'INTERVIEW PREP' in the sidebar. You'll see your performance stats and past quizzes." },
      { title: "Start a New Quiz", desc: "Click 'Start New Quiz'. The AI generates 10 questions specific to your industry and experience level." },
      { title: "Answer the Questions", desc: "Read each question carefully and pick your answer. Take your time — this is practice, not pressure." },
      { title: "Review Results", desc: "After finishing, your score is shown with AI-generated tips on where to improve. Past quizzes are tracked over time." },
    ],
    tip: "Practice at least 2-3 quizzes per week to build confidence. Review the improvement tips after each session — they are gold!",
  },
  {
    id: "insights",
    icon: BarChart2,
    color: "amber",
    title: "Industry Insights",
    tagline: "Know your market inside and out",
    image: "/guides/insights.png",
    steps: [
      { title: "Access Insights", desc: "Click 'INDUSTRY INSIGHTS' in the sidebar. If you haven't completed onboarding, you'll be prompted to set your industry first." },
      { title: "Market Overview Cards", desc: "At the top, you'll see 4 summary cards: Market Outlook, Industry Growth Rate, Demand Level, and Top Skills in your field." },
      { title: "Salary Ranges Chart", desc: "The bar chart shows salary ranges (min, median, max) across common roles in your industry — great for salary negotiation." },
      { title: "Trends & Skills", desc: "Below the chart, read the Key Industry Trends and Recommended Skills to develop to stay ahead of the curve." },
    ],
    tip: "Industry Insights are refreshed via AI every 7 days with the latest market data. Check back weekly to stay up to date.",
  },
];

const colorMap = {
  blue: { bg: "bg-blue-50 dark:bg-blue-900/20", icon: "text-blue-600", border: "border-blue-200 dark:border-blue-800/30", badge: "bg-blue-600", step: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300" },
  indigo: { bg: "bg-indigo-50 dark:bg-indigo-900/20", icon: "text-indigo-600", border: "border-indigo-200 dark:border-indigo-800/30", badge: "bg-indigo-600", step: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300" },
  purple: { bg: "bg-purple-50 dark:bg-purple-900/20", icon: "text-purple-600", border: "border-purple-200 dark:border-purple-800/30", badge: "bg-purple-600", step: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300" },
  green: { bg: "bg-green-50 dark:bg-green-900/20", icon: "text-green-600", border: "border-green-200 dark:border-green-800/30", badge: "bg-green-600", step: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300" },
  amber: { bg: "bg-amber-50 dark:bg-amber-900/20", icon: "text-amber-600", border: "border-amber-200 dark:border-amber-800/30", badge: "bg-amber-500", step: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300" },
};

export default function UserGuidesPage() {
  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-10 text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-400/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-300" fill="currentColor" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-white/70">Official Documentation</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none">User Guides</h1>
            <p className="text-white/80 max-w-lg leading-relaxed font-medium">
              Everything you need to master CareerPilot Ai — from your first resume to acing your next interview. Step-by-step, no fluff.
            </p>
          </div>
          <div className="flex flex-col gap-3 flex-shrink-0">
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <CheckCircle className="w-4 h-4 text-green-300" /> 5 core features covered
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <CheckCircle className="w-4 h-4 text-green-300" /> Step-by-step instructions
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <CheckCircle className="w-4 h-4 text-green-300" /> Pro tips per feature
            </div>
          </div>
        </div>
      </div>

      {/* Quick Jump */}
      <div className="space-y-3">
        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">Jump to a Feature</h2>
        <div className="flex flex-wrap gap-3">
          {guides.map((guide) => {
            const colors = colorMap[guide.color];
            const Icon = guide.icon;
            return (
              <a
                key={guide.id}
                href={`#${guide.id}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${colors.border} ${colors.bg} ${colors.icon} text-sm font-bold transition-all hover:scale-105 hover:shadow-sm`}
              >
                <Icon className="w-4 h-4" />
                {guide.title}
              </a>
            );
          })}
        </div>
      </div>

      {/* Feature Guides */}
      <div className="space-y-16">
        {guides.map((guide) => {
          const colors = colorMap[guide.color];
          const Icon = guide.icon;
          return (
            <section key={guide.id} id={guide.id} className="scroll-mt-8 space-y-8">
              {/* Feature Header */}
              <div className={`flex items-center gap-4 p-6 rounded-2xl border ${colors.border} ${colors.bg}`}>
                <div className={`w-14 h-14 ${colors.bg} rounded-2xl flex items-center justify-center shadow-sm border ${colors.border} flex-shrink-0`}>
                  <Icon className={`w-7 h-7 ${colors.icon}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{guide.title}</h2>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full text-white ${colors.badge}`}>Guide</span>
                  </div>
                  <p className={`text-sm font-semibold ${colors.icon} mt-0.5`}>{guide.tagline}</p>
                </div>
              </div>

              {/* Main Content: Steps and Visual Aid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <div className="space-y-4">
                  {guide.steps.map((step, idx) => (
                    <Card key={idx} className="bg-white dark:bg-card border border-gray-100 dark:border-white/5 rounded-2xl shadow-sm group hover:shadow-md transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className={`w-8 h-8 rounded-xl ${colors.step} flex items-center justify-center font-black text-sm flex-shrink-0 mt-0.5`}>
                            {idx + 1}
                          </div>
                          <div className="space-y-1.5 min-w-0">
                            <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{step.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{step.desc}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="space-y-6">
                  {/* Image Aid */}
                  <div className={`relative aspect-[16/11] rounded-3xl overflow-hidden border ${colors.border} shadow-2xl transition-transform hover:scale-[1.02] duration-500`}>
                    <Image
                      src={guide.image}
                      alt={`${guide.title} UI Illustration`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                      <Sparkles className="w-3 h-3" /> Interface Preview
                    </div>
                  </div>

                  {/* Pro Tip */}
                  <div className={`flex items-start gap-3 p-5 rounded-2xl border ${colors.border} ${colors.bg}`}>
                    <Lightbulb className={`w-5 h-5 ${colors.icon} flex-shrink-0 mt-0.5`} />
                    <div>
                      <span className={`text-xs font-black uppercase tracking-wider ${colors.icon}`}>Pro Tip</span>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">{guide.tip}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Need Help Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-8 bg-white dark:bg-card border border-gray-100 dark:border-white/5 rounded-3xl shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">Still have questions?</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Tell us what you&apos;re missing — your feedback shapes future guides.</p>
          </div>
        </div>
        <Link
          href="/suggest-feature"
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md hover:shadow-blue-500/20 flex-shrink-0"
        >
          Suggest Improvement <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
