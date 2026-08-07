import React from 'react';
import { cleanMathToHTML } from './FormattedText';

interface FormattedOptionProps {
  text: string;
  className?: string;
}

export const FormattedOption: React.FC<FormattedOptionProps> = ({ text, className = '' }) => {
  if (!text) return null;

  const trimmed = text.trim();

  // 1. Code block detection: ```sql ... ``` or ``` ... ```
  if (trimmed.startsWith('```') && trimmed.endsWith('```')) {
    const lines = trimmed.split('\n');
    const firstLine = lines[0].replace('```', '').trim();
    const codeContent = lines.slice(1, -1).join('\n');
    return (
      <div className={`mt-1 rounded border border-border bg-muted/60 p-2 font-mono text-xs text-foreground/90 overflow-x-auto ${className}`}>
        {firstLine && (
          <div className="text-[10px] font-bold text-muted-foreground uppercase mb-1 tracking-wider border-b border-border/40 pb-0.5">
            {firstLine}
          </div>
        )}
        <pre className="whitespace-pre overflow-x-auto leading-relaxed">{codeContent}</pre>
      </div>
    );
  }

  const cleanedHTML = cleanMathToHTML(text);

  return (
    <span 
      className={`text-foreground/90 font-medium ${className}`}
      dangerouslySetInnerHTML={{ __html: cleanedHTML }}
    />
  );
};
