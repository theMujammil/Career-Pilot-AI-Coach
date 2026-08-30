"use client";

import React, { useState, useEffect } from "react";
import { getUserAccountDetails, deleteUserAccount } from "@/actions/user";
import { useClerk } from "@clerk/nextjs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { 
  User, 
  Mail, 
  Briefcase, 
  Trash2, 
  ShieldAlert, 
  Calendar,
  CheckCircle2
} from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { BarLoader } from "react-spinners";

export default function AccountPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { signOut } = useClerk();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    const fetchDetails = async () => {
      try {
        const details = await getUserAccountDetails();
        setData(details);
      } catch (error) {
        toast.error("Failed to load account details");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, []);

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await deleteUserAccount();
      toast.success("Account deleted successfully");
      await signOut();
      router.push("/");
    } catch (error) {
      toast.error(error.message || "Failed to delete account");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <BarLoader color="#3b82f6" width={200} />
        <p className="text-sm font-medium text-muted-foreground animate-pulse">Loading your account details...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <ShieldAlert className="w-12 h-12 text-red-500" />
        <p className="text-lg font-bold text-gray-900 dark:text-white">Failed to load account</p>
        <p className="text-sm text-muted-foreground">We couldn't retrieve your account details. Please refresh the page.</p>
        <Button onClick={() => window.location.reload()} className="mt-4 rounded-full">Refresh Page</Button>
      </div>
    );
  }

  const { clerkUser, prismaUser } = data;

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20 mt-10 px-4">
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight gradient-title">My Account</h1>
        <p className="text-muted-foreground font-medium">Manage your profile and account settings on CareerPilot Ai</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Identity Card */}
        <Card className="md:col-span-1 border-none bg-white dark:bg-card shadow-xl rounded-3xl overflow-hidden relative group">
           <div className="h-24 bg-gradient-to-r from-blue-600 to-indigo-600" />
           <CardContent className="pt-0 relative -mt-12 flex flex-col items-center">
              <Avatar className="w-24 h-24 border-4 border-white dark:border-card shadow-lg mb-4">
                <AvatarImage src={clerkUser.imageUrl} />
                <AvatarFallback className="bg-blue-100 text-blue-600 font-bold text-xl">
                  {clerkUser.firstName?.[0] || clerkUser.username?.[0] || "U"}
                </AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {clerkUser.fullName || clerkUser.username || "User"}
              </h2>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">
                Member since {mounted ? new Date(clerkUser.createdAt).getFullYear() : "..."}
              </p>
              
              <div className="w-full mt-8 space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-muted/30 p-3 rounded-2xl">
                  <Mail className="w-4 h-4 text-blue-500" />
                  <span className="truncate">{clerkUser.emailAddresses[0].emailAddress}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-muted/30 p-3 rounded-2xl">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span>Joined {mounted ? new Date(clerkUser.createdAt).toLocaleDateString() : "..."}</span>
                </div>
              </div>
           </CardContent>
        </Card>

        {/* Data & Profile Details Card */}
        <Card className="md:col-span-2 border-none bg-white dark:bg-card shadow-xl rounded-3xl overflow-hidden">
          <CardHeader className="border-b border-gray-50 dark:border-white/5 bg-gray-50/50 dark:bg-muted/20 py-6 px-8">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
               <Briefcase className="w-5 h-5 text-blue-500" /> Professional Profile
            </CardTitle>
            <CardDescription className="text-xs font-medium">Your synchronized career data from CareerPilot AI</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            {prismaUser ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Target Industry</p>
                    <p className="text-lg font-bold capitalize">{prismaUser.industry?.replace(/-/g, " ") || "Not set"}</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Experience level</p>
                    <p className="text-lg font-bold">{prismaUser.experience || 0} Years</p>
                  </div>
                </div>

                <div className="space-y-3">
                   <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Key Expertise</p>
                   <div className="flex flex-wrap gap-2 pt-1">
                      {prismaUser.skills?.length > 0 ? prismaUser.skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 border-none px-3 py-1 rounded-xl font-bold flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3" /> {skill}
                        </Badge>
                      )) : <p className="text-sm text-muted-foreground italic">No skills listed yet.</p>}
                   </div>
                </div>

                <div className="space-y-3">
                   <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Professional Bio</p>
                   <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-medium bg-gray-50 dark:bg-muted/20 p-5 rounded-3xl border border-gray-100 dark:border-white/5">
                      {prismaUser.bio || "No professional bio provided."}
                   </p>
                </div>
              </>
            ) : (
              <div className="py-10 text-center space-y-4">
                <div className="bg-yellow-50 dark:bg-yellow-900/10 p-6 rounded-3xl border border-yellow-100 dark:border-yellow-900/30">
                  <ShieldAlert className="w-10 h-10 text-yellow-600 dark:text-yellow-500 mx-auto mb-3" />
                  <h3 className="font-bold text-gray-900 dark:text-white">Profile Data Missing</h3>
                  <p className="text-sm text-muted-foreground mt-1 px-4">You haven't completed your career profile yet. Complete onboarding to see your details here.</p>
                  <Button variant="default" className="mt-5 rounded-full px-6 font-bold bg-blue-600 hover:bg-blue-700" onClick={() => router.push("/onboarding")}>
                    Complete Profile
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Danger Zone */}
      <Card className="border-2 border-red-100 dark:border-red-900/20 bg-red-50/20 dark:bg-red-900/5 rounded-[2rem] overflow-hidden">
        <CardHeader className="py-6 px-8 flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-xl font-black text-red-600 dark:text-red-500 flex items-center gap-2">
              <Trash2 className="w-5 h-5" /> Danger Zone
            </CardTitle>
            <CardDescription className="text-xs text-red-500/70 font-bold uppercase tracking-widest">Irreversible Account Actions</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-8 pb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
             <p className="text-sm font-bold text-gray-900 dark:text-white">Delete CareerPilot Ai Account</p>
             <p className="text-[13px] text-gray-500 font-medium">
               This will permanently delete your resumes, cover letters, industry insights, and all personal data.
               This action cannot be undone.
             </p>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="rounded-2xl px-10 py-6 h-auto font-black tracking-tight shadow-lg shadow-red-500/20 hover:scale-105 active:scale-95 transition-all">
                DELETE ACCOUNT
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="rounded-[2.5rem] p-10 max-w-lg border-none shadow-2xl">
              <AlertDialogHeader>
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-3xl flex items-center justify-center mb-6">
                  <ShieldAlert className="w-8 h-8 text-red-600 dark:text-red-500" />
                </div>
                <AlertDialogTitle className="text-2xl font-black tracking-tight">Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription className="text-base text-muted-foreground pt-2">
                  This action is permanent and <span className="text-red-600 dark:text-red-500 font-bold underline decoration-2">cannot be reversed</span>.
                  All your professional documents and history will be wiped from our servers forever.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="pt-10 gap-3">
                <AlertDialogCancel className="rounded-2xl px-8 h-12 font-bold ring-offset-background transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring border-none bg-gray-100 dark:bg-muted">Cancel</AlertDialogCancel>
                <AlertDialogAction 
                  className="rounded-2xl px-8 h-12 font-bold bg-red-600 hover:bg-red-700 text-white border-none"
                  onClick={handleDeleteAccount}
                  disabled={deleting}
                >
                  {deleting ? "DELETING..." : "YES, DELETE ACCOUNT"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
