"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import api from "@/lib/axios";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Lock, ShieldCheck, Loader2, KeyRound, ArrowLeft, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const initTheme = useStore((state) => state.initTheme);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [view, setView] = useState("login");
  const [focusedField, setFocusedField] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    initTheme();
  }, [initTheme]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      Cookies.set("adminToken", res.data.token, { expires: 30 });
      toast.success("Welcome back, Basirat!");
      router.push("/"); 
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/forgot-password", { email });
      toast.success(res.data.message || "Reset token generated!");
      if (res.data.resetToken) {
        setResetToken(res.data.resetToken);
      }
      setView("reset"); 
    } catch (error) {
      toast.error(error.response?.data?.message || "Error generating reset link");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.put(`/auth/reset-password/${resetToken}`, { password });
      toast.success(res.data.message || "Password reset successful!");
      setView("login"); 
      setPassword("");
      setResetToken("");
      setShowPassword(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid or expired token");
    } finally {
      setLoading(false);
    }
  };

  const eyeOffset = Math.min((view === 'reset' ? resetToken.length : email.length) * 0.4, 6);
  const isPasswordHidden = focusedField === "password" && !showPassword;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden selection:bg-primary/30">
      
      <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-primary/10 blur-[120px] animate-blob" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-primary/10 blur-[120px] animate-blob animation-delay-2000" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10 px-4 mt-16">
        
        {mounted && (
          <motion.div
            initial={{ y: -150, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, duration: 1.2 }}
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-40 h-40 z-20 pointer-events-none drop-shadow-2xl"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <circle cx="50" cy="35" r="28" fill="currentColor" className="text-primary" />
              <circle cx="50" cy="15" r="14" fill="currentColor" className="text-primary" />
              <circle cx="50" cy="50" r="24" fill="currentColor" className="text-muted" />
              <path d="M 26 50 Q 50 15 74 50 Q 50 20 26 50 Z" fill="currentColor" className="text-primary" />
              <circle cx="35" cy="55" r="3" fill="currentColor" className="text-destructive opacity-30" />
              <circle cx="65" cy="55" r="3" fill="currentColor" className="text-destructive opacity-30" />

              <g className="transition-all duration-200 ease-out">
                <circle cx="38" cy="48" r="5" fill="currentColor" className="text-background" />
                <motion.circle cx={38 + (focusedField !== 'password' ? eyeOffset : 0)} cy="48" r="2.5" fill="currentColor" className="text-foreground" />
                <circle cx="62" cy="48" r="5" fill="currentColor" className="text-background" />
                <motion.circle cx={62 + (focusedField !== 'password' ? eyeOffset : 0)} cy="48" r="2.5" fill="currentColor" className="text-foreground" />
              </g>

              <path d="M 50 54 L 48 58 L 50 58" stroke="currentColor" strokeWidth="1" fill="none" className="text-foreground/30" />
              <motion.path 
                d={isPasswordHidden ? "M 45 64 Q 50 64 55 64" : "M 45 62 Q 50 68 55 62"} 
                stroke="currentColor" 
                strokeWidth="1.5" 
                fill="none" 
                strokeLinecap="round"
                className="text-foreground/60 transition-all duration-300"
              />

              <motion.g
                initial={false}
                animate={{ y: isPasswordHidden ? -22 : 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <path d="M 26 75 Q 35 65 40 70" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" className="text-muted" />
                <path d="M 74 75 Q 65 65 60 70" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" className="text-muted" />
                <path d="M 40 70 V 60 Q 50 45 60 60 V 70" stroke="currentColor" strokeWidth="4" fill="none" className="text-foreground/40" />
                <rect x="35" y="70" width="30" height="24" rx="4" fill="currentColor" className="text-primary drop-shadow-md" />
                <circle cx="50" cy="78" r="3" fill="currentColor" className="text-primary-foreground" />
                <path d="M 48 78 L 47 85 L 53 85 L 52 78 Z" fill="currentColor" className="text-primary-foreground" />
              </motion.g>
            </svg>
          </motion.div>
        )}

        <Card className="relative pt-16 pb-6 px-4 sm:px-8 bg-card/60 backdrop-blur-xl border-border/50 shadow-2xl rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-0">
            
            <div className="text-center mb-6 space-y-2">
              <h1 className="text-3xl font-black tracking-tight text-foreground flex items-center justify-center gap-2 cursor-default">
                BASIRAT<span className="text-primary">.</span>
              </h1>
              <p className="text-muted-foreground text-sm font-semibold cursor-default">
                {view === "login" && "Secure Admin Workspace"}
                {view === "forgot" && "Reset Your Password"}
                {view === "reset" && "Enter New Password"}
              </p>
            </div>

            <AnimatePresence mode="wait">
              
              {view === "login" && (
                <motion.form 
                  key="login"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleLogin} 
                  className="space-y-5"
                >
                  <div className="space-y-2 relative group">
                    <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1 group-focus-within:text-primary transition-colors cursor-pointer">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input 
                        type="email" 
                        placeholder="admin@example.com" 
                        className="pl-12 h-14 bg-background/50 border-border/50 text-foreground focus-visible:ring-2 focus-visible:ring-primary rounded-2xl transition-all cursor-text"
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 relative group">
                    <div className="flex justify-between items-center ml-1">
                      <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider group-focus-within:text-primary transition-colors cursor-pointer">
                        Password
                      </Label>
                      <button 
                        type="button" 
                        onClick={() => setView("forgot")}
                        className="text-xs font-bold text-primary hover:text-primary/80 transition-colors cursor-pointer"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••••••" 
                        className="pl-12 pr-12 h-14 bg-background/50 border-border/50 text-foreground focus-visible:ring-2 focus-visible:ring-primary rounded-2xl transition-all font-mono text-lg tracking-widest cursor-text"
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField(null)}
                      />
                      <div 
                        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5 cursor-pointer" /> : <Eye className="h-5 w-5 cursor-pointer" />}
                      </div>
                    </div>
                  </div>

                  <Button type="submit" disabled={loading} className="w-full mt-2 h-14 text-base font-bold tracking-wide rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_20px_-5px] shadow-primary/40 cursor-pointer">
                    {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin opacity-80" /> Authenticating...</> : <><ShieldCheck className="mr-2 h-5 w-5" /> Secure Login</>}
                  </Button>
                </motion.form>
              )}

              {view === "forgot" && (
                <motion.form 
                  key="forgot"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleForgotPassword} 
                  className="space-y-5"
                >
                  <p className="text-sm text-muted-foreground text-center mb-4 cursor-default">
                    Enter your admin email address and we'll send you a security token to reset your password.
                  </p>

                  <div className="space-y-2 relative group">
                    <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1 group-focus-within:text-primary transition-colors cursor-pointer">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input 
                        type="email" 
                        placeholder="admin@example.com" 
                        className="pl-12 h-14 bg-background/50 border-border/50 text-foreground focus-visible:ring-2 focus-visible:ring-primary rounded-2xl transition-all cursor-text"
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-2">
                    <Button type="submit" disabled={loading} className="w-full h-14 text-base font-bold tracking-wide rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_20px_-5px] shadow-primary/40 cursor-pointer">
                      {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Send Reset Token"}
                    </Button>
                    
                    <Button type="button" variant="ghost" onClick={() => setView("login")} className="w-full h-12 text-sm font-semibold rounded-2xl text-muted-foreground hover:text-foreground cursor-pointer">
                      <ArrowLeft className="mr-2 h-4 w-4" /> Back to Login
                    </Button>
                  </div>
                </motion.form>
              )}

              {view === "reset" && (
                <motion.form 
                  key="reset"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleResetPassword} 
                  className="space-y-5"
                >
                  <div className="space-y-2 relative group">
                    <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1 group-focus-within:text-primary transition-colors cursor-pointer">
                      Reset Token
                    </Label>
                    <div className="relative">
                      <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input 
                        type="text" 
                        placeholder="Paste reset token here" 
                        className="pl-12 h-14 bg-background/50 border-border/50 text-foreground focus-visible:ring-2 focus-visible:ring-primary rounded-2xl transition-all font-mono cursor-text"
                        required 
                        value={resetToken}
                        onChange={(e) => setResetToken(e.target.value)}
                        onFocus={() => setFocusedField('token')}
                        onBlur={() => setFocusedField(null)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 relative group">
                    <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1 group-focus-within:text-primary transition-colors cursor-pointer">
                      New Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••••••" 
                        className="pl-12 pr-12 h-14 bg-background/50 border-border/50 text-foreground focus-visible:ring-2 focus-visible:ring-primary rounded-2xl transition-all font-mono text-lg tracking-widest cursor-text"
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField(null)}
                      />
                      <div 
                        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5 cursor-pointer" /> : <Eye className="h-5 w-5 cursor-pointer" />}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-2">
                    <Button type="submit" disabled={loading} className="w-full h-14 text-base font-bold tracking-wide rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_20px_-5px] shadow-primary/40 cursor-pointer">
                      {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Update Password"}
                    </Button>
                    
                    <Button type="button" variant="ghost" onClick={() => setView("login")} className="w-full h-12 text-sm font-semibold rounded-2xl text-muted-foreground hover:text-foreground cursor-pointer">
                      Cancel
                    </Button>
                  </div>
                </motion.form>
              )}

            </AnimatePresence>
          </CardContent>
        </Card>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 10s infinite alternate cubic-bezier(0.4, 0, 0.2, 1); }
        .animation-delay-2000 { animation-delay: 2s; }
      `}} />
    </div>
  );
}