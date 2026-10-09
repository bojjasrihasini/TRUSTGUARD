import React, { useState, useRef, useEffect } from 'react';
import { 
  BotMessageSquare, 
  Send, 
  Sparkles, 
  User, 
  RotateCcw,
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

interface ChatMessage {
  id: string;
  sender: 'user' | 'copilot';
  text: string;
  timestamp: string;
  source?: string;
}

export const TrustCopilotView: React.FC = () => {
  const { 
    selectedThreat, 
    mitigationApplied, 
    stats, 
    coordinatedSummary, 
    brandIdentity 
  } = useRisk();

  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'MSG-INIT',
      sender: 'copilot',
      text: `Hello, I am **TrustCopilot**, your digital risk protection assistant for **${brandIdentity.brandName}**.

I am actively tracking our threat perimeter. Currently monitoring **127 total assets**, including the active critical vector **${selectedThreat.name}** (Risk Score: **${selectedThreat.riskScore}/100**).

Feel free to ask questions about our threat landscape or click any of the suggested prompts below.`,
      timestamp: 'Just now',
      source: 'trustgraph-intel-engine'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Suggested questions from Section 26
  const suggestedQuestions = [
    'What is my highest risk?',
    'Why is this threat critical?',
    'What should I investigate first?',
    'Show connected threats.',
    'How can I reduce this risk?',
  ];

  const handleSend = async (textToSend?: string) => {
    const prompt = textToSend || inputPrompt;
    if (!prompt.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `USER-${Date.now()}`,
      sender: 'user',
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputPrompt('');
    setLoading(true);

    try {
      const response = await fetch('/api/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          context: {
            selectedThreat: {
              name: selectedThreat.name,
              riskScore: selectedThreat.riskScore,
              category: selectedThreat.category,
              platform: selectedThreat.platform,
              financialExposure: selectedThreat.financialExposure,
              evidence: selectedThreat.evidence,
              contributingFactors: selectedThreat.contributingFactors,
            },
            isMitigated: mitigationApplied,
            stats,
            syndicate: coordinatedSummary,
            brand: brandIdentity,
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [
          ...prev,
          {
            id: `COPILOT-${Date.now()}`,
            sender: 'copilot',
            text: data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            source: data.source,
          },
        ]);
      } else {
        throw new Error('Server error');
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `COPILOT-${Date.now()}`,
          sender: 'copilot',
          text: `### Threat Intel Brief:\n\nBased on current telemetry for **${selectedThreat.name}**:\n* Current Risk: **${selectedThreat.riskScore}/100**\n* Connected Syndicate: **FinShadow Syndicate #402**\n* Recommended Action: Submit platform abuse takedown and blacklist domain \`abcbank-support-login.com\`.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          source: 'trustgraph-intel-engine',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header (Section 26) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            TrustCopilot
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Ask about your digital risk.
          </p>
        </div>

        <button
          onClick={() => {
            setMessages([
              {
                id: 'MSG-INIT',
                sender: 'copilot',
                text: `Conversation reset. How can I assist your investigation for **${brandIdentity.brandName}**?`,
                timestamp: 'Just now',
                source: 'trustgraph-intel-engine'
              }
            ]);
          }}
          className="btn-hover flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#0B1736] hover:bg-slate-50 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-xs cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-blue-600" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Suggested Questions (Section 26) */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Suggested Questions:</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {suggestedQuestions.map((q) => (
            <button
              key={q}
              onClick={() => handleSend(q)}
              disabled={loading}
              className="btn-hover text-xs font-medium px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-blue-50 text-slate-700 dark:text-slate-300 hover:text-blue-600 border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Clean Chat Window (Section 26) */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs h-[480px] flex flex-col justify-between">
        
        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((msg) => {
            const isCopilot = msg.sender === 'copilot';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 text-xs leading-relaxed ${
                  isCopilot ? 'items-start' : 'items-start flex-row-reverse'
                }`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  isCopilot 
                    ? 'bg-blue-600 text-white shadow-xs' 
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}>
                  {isCopilot ? <BotMessageSquare className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                {/* Bubble */}
                <div className={`max-w-[85%] rounded-2xl p-4 space-y-1.5 ${
                  isCopilot
                    ? 'bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200'
                    : 'bg-blue-600 text-white'
                }`}>
                  <div className="flex items-center justify-between text-[10px] font-mono opacity-70 mb-1">
                    <span className="font-bold">{isCopilot ? 'TrustCopilot AI' : 'You'}</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  <div className="space-y-1.5 whitespace-pre-wrap">
                    {msg.text}
                  </div>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-500 p-2">
              <BotMessageSquare className="w-4 h-4 text-blue-600 animate-spin" />
              <span>Analyzing digital risk intelligence...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3"
        >
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Ask about your digital risk, threats, or mitigation actions..."
            className="flex-1 px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600"
          />
          <button
            type="submit"
            disabled={loading || !inputPrompt.trim()}
            className="btn-hover px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5 shadow-xs"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>

      </div>

    </div>
  );
};
