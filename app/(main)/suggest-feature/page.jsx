"use client";

import { useState, useTransition } from "react";
import { submitSuggestion } from "@/actions/suggestions";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  CheckCircle2,
  Send,
  Lightbulb,
  Zap,
  Bug,
  BarChart2,
  Layout,
  HelpCircle,
} from "lucide-react";

const categories = [
  { value: "feature", label: "New Feature", icon: Sparkles, color: "text-blue-500" },
  { value: "ui", label: "UI / UX", icon: Layout, color: "text-purple-500" },
  { value: "performance", label: "Performance", icon: Zap, color: "text-yellow-500" },
  { value: "bug", label: "Bug Report", icon: Bug, color: "text-red-500" },
  { value: "analytics", label: "Analytics", icon: BarChart2, color: "text-green-500" },
  { value: "general", label: "Other", icon: HelpCircle, color: "text-gray-500" },
];

export default function SuggestFeaturePage() {
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("feature");
  const [form, setForm] = useState({ title: "", description: "" });
  const [charCount, setCharCount] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) { setError("Please enter a title for your suggestion."); return; }
    if (!form.description.trim()) { setError("Please describe your suggestion in detail."); return; }
    if (form.description.trim().length < 20) { setError("Description must be at least 20 characters."); return; }

    startTransition(async () => {
      try {
        await submitSuggestion({ title: form.title, description: form.description, category: selectedCategory });
        setSubmitted(true);
      } catch (err) {
        setError(err.message || "Something went wrong. Please try again.");
      }
    });
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-6">
        <div className="w-24 h-24 bg-green-50 dark:bg-green-900/20 rounded-3xl flex items-center justify-center mx-auto shadow-lg border border-green-100 dark:border-green-800/30">
          <CheckCircle2 className="w-12 h-12 text-green-500" />
        </div>
        <div className="space-y-3">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Thanks for your input! 🎉</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
            Your suggestion has been submitted and saved. We review all feedback personally and use it to shape the future of CareerPilot Ai.
          </p>
        </div>
        <div className="flex gap-3 justify-center pt-4">
          <Button
            variant="outline"
            className="rounded-xl font-semibold"
            onClick={() => { setSubmitted(false); setForm({ title: "", description: "" }); setSelectedCategory("feature"); setCharCount(0); }}
          >
            Submit Another
          </Button>
          <Button className="rounded-xl font-semibold bg-blue-600 hover:bg-blue-700" onClick={() => window.location.href = "/dashboard"}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center border border-blue-100 dark:border-blue-800/30 shadow-sm">
            <Lightbulb className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Suggest a Feature</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Your ideas shape the future of CareerPilot Ai</p>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Ideas Submitted", value: "100+", icon: Lightbulb },
          { label: "Features Shipped", value: "12", icon: CheckCircle2 },
          { label: "In Development", value: "5", icon: Sparkles },
        ].map((stat) => (
          <Card key={stat.label} className="bg-white dark:bg-card border border-gray-100 dark:border-white/5 rounded-2xl shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <stat.icon className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-xl font-black text-gray-900 dark:text-white leading-none">{stat.value}</p>
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-0.5">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Form */}
      <Card className="bg-white dark:bg-card border border-gray-100 dark:border-white/5 rounded-3xl shadow-sm overflow-hidden">
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-7">
            {/* Category */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Category</label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const active = selectedCategory === cat.value;
                  return (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-[10px] font-bold uppercase tracking-wider ${
                        active
                          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600"
                          : "border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-muted/30 text-gray-400 hover:border-gray-200 dark:hover:border-white/10 hover:text-gray-600 dark:hover:text-gray-300"
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${active ? "text-blue-600" : cat.color}`} />
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <label htmlFor="title" className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Feature Title <span className="text-red-400">*</span>
              </label>
              <input
                id="title"
                type="text"
                maxLength={120}
                placeholder="e.g., Add LinkedIn profile import..."
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-muted/30 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <p className="text-[11px] text-gray-400 text-right">{form.title.length}/120</p>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                id="description"
                rows={6}
                maxLength={2000}
                placeholder="Describe your idea in detail... What problem does it solve? How would it work? Why is it important to you?"
                value={form.description}
                onChange={(e) => { setForm((f) => ({ ...f, description: e.target.value })); setCharCount(e.target.value.length); }}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-muted/30 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none leading-relaxed"
              />
              <div className="flex justify-between items-center">
                <p className="text-[11px] text-gray-400">Minimum 20 characters</p>
                <p className={`text-[11px] font-semibold ${charCount > 1800 ? "text-red-400" : "text-gray-400"}`}>{charCount}/2000</p>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/30 rounded-xl">
                <Bug className="w-4 h-4 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-600 dark:text-red-400 font-medium">{error}</p>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={isPending}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl py-6 text-sm tracking-wide transition-all shadow-lg hover:shadow-blue-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  Submit Suggestion
                </span>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Tip */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/20 rounded-2xl">
        <Lightbulb className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">Good suggestions get shipped faster</p>
          <p className="text-xs text-blue-600/70 dark:text-blue-400/70 mt-0.5 leading-relaxed">
            Include the problem you&apos;re facing, why it matters to you, and how you envision a solution. The more context, the better!
          </p>
        </div>
      </div>
    </div>
  );
}
