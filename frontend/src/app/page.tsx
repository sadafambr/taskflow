import Link from 'next/link';
import Button from '@/components/ui/Button';
import { ArrowRight, CheckCircle, Smartphone, Zap } from 'lucide-react';
import Card from '@/components/ui/Card';

import styles from '@/styles/landing.module.css';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-900 overflow-hidden">
      {/* Background elements */}
      <div className={`absolute top-0 left-0 w-full h-full overflow-hidden z-0`}>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-[float_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-[float_10s_ease-in-out_infinite_reverse]" />
      </div>

      <main className={`relative z-10 container mx-auto px-4 ${styles.hero}`}>
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md animate-[fade-in_1s_ease-out]">
            <span className="text-sm font-medium text-purple-300">New Feature: AI Task Summaries ✨</span>
          </div>

          <h1 className={`${styles.heroTitle} text-white mb-6 animate-[fade-in_1.2s_ease-out]`}>
            Manage Tasks with <br />
            <span className="gradient-text">AI-Powered Intelligence</span>
          </h1>

          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-[fade-in_1.4s_ease-out]">
            Streamline your workflow, get intelligent insights, and stay organized with a task manager designed for the future.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-[fade-in_1.6s_ease-out]">
            <Link href="/signup">
              <Button size="lg" className="rounded-full px-8 py-6 text-lg shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_50px_rgba(139,92,246,0.5)] transition-shadow">
                Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="ghost" size="lg" className="rounded-full px-8 py-6 text-lg hover:bg-white/5 border border-transparent hover:border-white/10">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Features Preview */}
      <section className="relative z-10 py-24 border-t border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Smart Organization', desc: 'Categorize and prioritize tasks automatically with smart filters.' },
              { title: 'AI Insights', desc: 'Get weekly summaries and productivity tips powered by AI.' },
              { title: 'Dark Mode', desc: 'Beautifully crafted dark theme that is easy on the eyes.' }
            ].map((feature, i) => (
              <div key={i} className={styles.featureCard}>
                <Card variant="glass" className="p-8 h-full bg-dark-800/50 hover:bg-dark-700/50 border border-white/5">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6">
                    <div className="w-6 h-6 bg-purple-500 rounded-full blur-[10px] opacity-50 absolute" />
                    <div className="w-3 h-3 bg-purple-400 rounded-full relative z-10" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
