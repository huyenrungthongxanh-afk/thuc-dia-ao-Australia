import { FormEvent, useEffect, useRef, useState } from 'react';
import { Compass, Send, ShieldCheck, Trash2, X } from 'lucide-react';
import { SECTOR_META } from '../data/australiaGeoData';
import { AppView, FieldStation, GeoAiMessage } from '../types/geography';

interface GeoAiDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: AppView;
  activeStation: FieldStation;
  queuedPrompt: string | null;
  onConsumeQueuedPrompt: () => void;
}

const DEFAULT_PROMPTS = [
  'Vì sao khu vực dịch vụ chiếm tới ~67% GDP nhưng khoáng sản và nông sản lại dẫn đầu xuất khẩu hàng hóa của Australia?',
  'Phân tích mối liên hệ giữa phân bố dân cư ven biển đông nam và các trung tâm công nghiệp - dịch vụ.',
  'Gợi ý cách đối chiếu số liệu ABS và Geoscience Australia khi viết nhật kí thực địa.',
];

export function GeoAiDrawer({
  isOpen,
  onClose,
  activeView,
  activeStation,
  queuedPrompt,
  onConsumeQueuedPrompt,
}: GeoAiDrawerProps) {
  const [messages, setMessages] = useState<GeoAiMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Xin chào! Tôi là AUSTRALIA GEO AI – Trợ lí Dữ liệu Địa lí Thông minh. Bạn có thể hỏi về đặc điểm phân bố, nhân tố ảnh hưởng, số liệu ABS/Geoscience Australia hoặc xin gợi ý phương pháp phân tích cho từng trạm thực địa.',
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: GeoAiMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/geo-ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory
            .filter((m) => m.id !== 'welcome' && !m.isError)
            .map((m) => ({ role: m.role, content: m.content })),
          context: {
            activeView,
            stationTitle: `${activeStation.code}: ${activeStation.title}`,
            stationLocation: activeStation.locationSummary,
            sectorName: SECTOR_META[activeStation.sector].name,
            stationFacts: activeStation.stats.map(
              (s) => `${s.label}: ${s.value} ${s.unit} (${s.source}, ${s.year})`
            ),
          },
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      const replyText = data.reply;
      if (!response.ok || !replyText) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            content:
              data.error ||
              'Không thể kết nối tới máy chủ Australia Geo AI. Vui lòng kiểm tra lại.',
            timestamp: new Date().toLocaleTimeString('vi-VN', {
              hour: '2-digit',
              minute: '2-digit',
            }),
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: replyText,
          timestamp: new Date().toLocaleTimeString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: 'Mất kết nối tới máy chủ. Vui lòng thử gửi lại câu hỏi.',
          timestamp: new Date().toLocaleTimeString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && queuedPrompt) {
      const prompt = queuedPrompt;
      onConsumeQueuedPrompt();
      void sendMessage(prompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, queuedPrompt]);

  if (!isOpen) return null;

  const activePrompts =
    activeView === AppView.STATIONS || activeView === AppView.MAP
      ? activeStation.aiSuggestedPrompts
      : DEFAULT_PROMPTS;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="geo-ai-title"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg bg-white h-full border-l border-slate-200 flex flex-col">
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-sky-700" aria-hidden="true" />
              <h2 id="geo-ai-title" className="font-display text-lg font-bold text-slate-900">
                AUSTRALIA GEO AI
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              Trợ lí Dữ liệu Địa lí Thông minh · Ngữ cảnh: {activeStation.code}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              title="Xóa hội thoại"
              aria-label="Xóa lịch sử hội thoại"
              onClick={() => setMessages((prev) => prev.slice(0, 1))}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Đóng Australia Geo AI"
              onClick={onClose}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Responsible AI Ethics Banner */}
        <div className="px-4 py-2.5 bg-sky-50 border-b border-sky-100 flex items-start gap-2 text-[11px] text-sky-900">
          <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Sử dụng AI có trách nhiệm: Đối chiếu số liệu với nguồn ABS, Geoscience Australia, DAFF và tự diễn đạt nhận xét bằng ngôn ngữ của bạn trong Nhật kí thực địa.
          </p>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-sky-700 text-white'
                    : msg.isError
                    ? 'bg-red-50 border border-red-200 text-red-900'
                    : 'bg-white border border-slate-200 text-slate-800'
                }`}
              >
                {msg.content}
              </div>
              <span className="text-[11px] text-slate-400 mt-1 px-1 font-mono-tabular">
                {msg.role === 'user' ? 'Học sinh' : 'Australia Geo AI'} · {msg.timestamp}
              </span>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start">
              <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-600">
                Đang phân tích dữ liệu địa lí Australia...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="px-4 py-3 bg-white border-t border-slate-200 space-y-2">
          <p className="text-[11px] font-semibold text-slate-500">Gợi ý câu hỏi nhanh:</p>
          <div className="flex flex-wrap gap-1.5">
            {activePrompts.map((promptText, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isLoading}
                onClick={() => void sendMessage(promptText)}
                className="text-left text-xs px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-sky-50 hover:text-sky-900 text-slate-700 transition-colors border border-slate-200 disabled:opacity-50"
              >
                {promptText}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-200 flex gap-2">
          <label htmlFor="geo-ai-input" className="sr-only">
            Nhập câu hỏi địa lí cho Australia Geo AI
          </label>
          <input
            id="geo-ai-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Hỏi về số liệu, vùng sản xuất, nhân tố phân bố..."
            disabled={isLoading}
            className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Gửi câu hỏi"
            className="px-4 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors min-h-[42px]"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Gửi</span>
          </button>
        </form>
      </div>
    </div>
  );
}
