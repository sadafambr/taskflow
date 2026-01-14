'use client';

import { useState } from 'react';
import { ai } from '@/lib/api';
import Card from './ui/Card';
import Button from './ui/Button';
import { AISummary as AISummaryType } from '@/types';
import { Sparkles, Lightbulb, ListTodo, Loader2, ArrowRight } from 'lucide-react';
import styles from '@/styles/components/aiSummary.module.css';

export default function AISummary() {
    const [summaryData, setSummaryData] = useState<AISummaryType | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const generateSummary = async () => {
        setLoading(true);
        setError('');

        try {
            const data = await ai.getSummary();
            setSummaryData(data);
        } catch (err) {
            setError('Failed to generate summary. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.summaryCard}>
            <div className={styles.summaryHeader}>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                        <Sparkles className="w-5 h-5 text-purple-400" />
                    </div>
                    <h2 className="text-xl font-bold text-white">Weekly AI Insight</h2>
                </div>
                <Button onClick={generateSummary} size="sm" loading={loading} disabled={loading} variant="secondary">
                    {summaryData ? 'Refresh' : 'Generate'}
                </Button>
            </div>

            {loading ? (
                <div className="text-center py-8">
                    <Loader2 className="w-8 h-8 text-purple-400 animate-spin mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Analyzing your productivity...</p>
                </div>
            ) : summaryData ? (
                <div className="space-y-4 animate-in fade-in duration-500">
                    <p className="text-gray-300 leading-relaxed">
                        {summaryData.summary}
                    </p>

                    <div className={styles.insightBox}>
                        <h4 className="text-sm font-semibold text-purple-300 mb-2 uppercase tracking-wide">Productivity Tip</h4>
                        <p className="text-white font-medium">{summaryData.insight}</p>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">Recommended Actions</h4>
                        <div className="space-y-2">
                            {summaryData.action_items.map((item, i) => (
                                <div key={i} className={styles.actionItem}>
                                    <ArrowRight className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-200">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center py-8 text-gray-500">
                    <p>Click generate to get AI-powered insights about your tasks.</p>
                </div>
            )}
            {error && (
                <p className="text-red-400 text-sm text-center mt-2">{error}</p>
            )}
        </div>
    );
}
