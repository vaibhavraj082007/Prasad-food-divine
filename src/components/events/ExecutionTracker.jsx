import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, TrendingUp } from 'lucide-react';

export const ExecutionTracker = ({ data, onUpdate }) => {
    const { execution_checklist = [] } = data;

    const toggleItem = (index) => {
        const updatedChecklist = execution_checklist.map((item, i) =>
            i === index ? { ...item, completed: !item.completed } : item
        );
        onUpdate({ ...data, execution_checklist: updatedChecklist });
    };

    const completedCount = execution_checklist.filter(i => i.completed).length;
    const progressPercent = Math.round((completedCount / (execution_checklist.length || 1)) * 100);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Progress Card */}
            <div className="glass p-8 rounded-[2rem] border-rich-gold/20 bg-gradient-to-br from-white/80 to-rich-gold/5">
                <div className="flex justify-between items-end mb-4">
                    <div>
                        <p className="text-gray-500 text-sm font-semibold uppercase tracking-widest mb-1 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-emerald-500" />
                            Event Day Status
                        </p>
                        <h3 className="text-3xl font-heading font-bold text-deep-brown">
                            {progressPercent}% Complete
                        </h3>
                    </div>
                    <div className="text-right">
                        <span className="text-4xl font-heading font-bold text-rich-gold">{completedCount}</span>
                        <span className="text-xl text-gray-400 font-heading">/{execution_checklist.length}</span>
                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Milestones</p>
                    </div>
                </div>

                <div className="h-4 w-full bg-rich-gold/10 rounded-full overflow-hidden border border-rich-gold/5">
                    <div
                        className="h-full bg-gradient-to-r from-rich-gold to-deep-brown transition-all duration-1000 ease-out"
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
            </div>

            {/* Task List */}
            <div className="grid grid-cols-1 gap-3">
                {execution_checklist.map((item, index) => (
                    <button
                        key={index}
                        onClick={() => toggleItem(index)}
                        className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all duration-300 text-left group ${item.completed
                            ? 'bg-deep-brown/5 border-deep-brown/20'
                            : 'bg-white border-white hover:border-rich-gold/30'
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            <div className={`transition-colors duration-300 ${item.completed ? 'text-rich-gold' : 'text-deep-brown/30 group-hover:text-rich-gold'}`}>
                                {item.completed ? <CheckCircle2 className="w-7 h-7" /> : <Circle className="w-7 h-7" />}
                            </div>
                            <div>
                                <span className={`text-lg font-bold transition-all ${item.completed ? 'text-deep-brown/40 line-through' : 'text-deep-brown'}`}>
                                    {item.item}
                                </span>
                                {item.completed && (
                                    <p className="text-[10px] text-rich-gold font-bold uppercase tracking-wider mt-1">Ready for event</p>
                                )}
                            </div>
                        </div>
                        {!item.completed && (
                            <span className="text-[10px] text-rich-gold/40 font-bold uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                                Click to finalize
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Live Badge */}
            <div className="flex justify-center pt-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-full animate-pulse shadow-sm border border-red-200">
                    <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                    <span className="text-xs font-bold uppercase tracking-widest">Live Integration Active</span>
                </div>
            </div>
        </div>
    );
};
