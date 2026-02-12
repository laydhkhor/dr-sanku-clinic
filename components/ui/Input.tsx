
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, icon, className = '', ...props }) => {
  return (
    <div className="space-y-2 relative w-full">
      {label && (
        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}
        <input 
          className={`w-full bg-slate-100 dark:bg-white/5 p-4 ${icon ? 'pl-12' : 'pl-4'} rounded-2xl outline-none focus:ring-2 ring-sky-500/50 transition-all dark:text-white border border-transparent focus:border-sky-500/30 ${className}`}
          {...props}
        />
      </div>
    </div>
  );
};

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="space-y-2 w-full">
      {label && (
        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">
          {label}
        </label>
      )}
      <textarea 
        className={`w-full bg-slate-100 dark:bg-white/5 p-4 rounded-2xl outline-none focus:ring-2 ring-sky-500/50 transition-all dark:text-white border border-transparent focus:border-sky-500/30 resize-none ${className}`}
        {...props}
      />
    </div>
  );
};
