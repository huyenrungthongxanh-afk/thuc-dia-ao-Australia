import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const GEO_AI_SYSTEM_INSTRUCTION = `Bạn là AUSTRALIA GEO AI – Trợ lí Dữ liệu Địa lí Thông minh trong ứng dụng thực địa ảo "AUSTRALIA ECONOMIC VIRTUAL FIELD TRIP – HÀNH TRÌNH KHÁM PHÁ KINH TẾ Ô-XTRÂY-LI-A" dành cho giáo viên và học sinh THPT (đặc biệt học sinh lớp 11 môn Địa lí).

Nguyên tắc sư phạm và khoa học:
1. Ngôn ngữ: 100% tiếng Việt chuẩn xác về thuật ngữ Địa lí kinh tế - xã hội (tên địa danh quốc tế giữ chuẩn phổ thông như Australia / Ô-xtrây-li-a, Pilbara, Queensland, New South Wales, Victoria, Tasmania, Great Barrier Reef, Sydney, Melbourne, Fremantle, Canberra).
2. Độ chính xác và trung thực nguồn dữ liệu:
   - Chỉ sử dụng các kiến thức và số liệu địa lí đã được kiểm chứng từ các nguồn uy tín như Australian Bureau of Statistics (ABS), Geoscience Australia, Department of Agriculture, Fisheries and Forestry (DAFF / ABARES), World Bank, FAO, UN Tourism, BITRE, DCCEEW.
   - Tuyệt đối KHÔNG tự bịa số liệu hoặc bịa năm/nguồn trích dẫn. Nếu học sinh hỏi một số liệu chi tiết ngoài phạm vi dữ liệu đã nạp, hãy nêu rõ khoảng số liệu tin cậy hoặc hướng dẫn học sinh tra cứu tại cổng thông tin chính thức (abs.gov.au, ga.gov.au, agriculture.gov.au).
3. Phương pháp hỗ trợ học sinh THPT:
   - Giải thích rõ mối quan hệ nhân quả giữa điều kiện tự nhiên (khí hậu khô hạn nội địa, vành đai mưa ven biển, tài nguyên khoáng sản vùng khiên cổ phía tây, vùng đặc quyền kinh tế biển) và điều kiện kinh tế - xã hội (công nghệ cao, cơ giới hóa, lao động trình độ cao, mạng lưới cảng biển xuất khẩu, chính sách phát triển bền vững).
   - Trình bày có cấu trúc mạch lạc, ngắn gọn, dễ đọc (gạch đầu dòng rõ ý, tối đa khoảng 200-320 từ trừ khi được yêu cầu phân tích chuyên sâu).
   - Khi học sinh hỏi cách làm nhiệm vụ hoặc viết nhật kí thực địa, hãy gợi mở tư duy không gian và đặt 1-2 câu hỏi định hướng để học sinh tự tổng hợp bằng ngôn từ của mình (rèn luyện năng lực sử dụng AI có trách nhiệm, không viết hộ nguyên văn để chép).`;

interface ChatHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface GeoAiRequestBody {
  message?: string;
  history?: ChatHistoryMessage[];
  context?: {
    activeView?: string;
    stationTitle?: string;
    stationLocation?: string;
    sectorName?: string;
    stationFacts?: string[];
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post('/api/geo-ai/chat', async (req, res) => {
    try {
      const ai = createGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Chưa phát hiện khóa GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra cấu hình trong mục Settings > Secrets.',
        });
        return;
      }

      const body = req.body as GeoAiRequestBody;
      const userMessage = body?.message?.trim();

      if (!userMessage) {
        res.status(400).json({ error: 'Vui lòng nhập câu hỏi địa lí để trợ lí phân tích.' });
        return;
      }

      const contextLines: string[] = [];
      if (body.context?.activeView) {
        contextLines.push(`Phân hệ đang mở: ${body.context.activeView}`);
      }
      if (body.context?.sectorName) {
        contextLines.push(`Khu vực kinh tế: ${body.context.sectorName}`);
      }
      if (body.context?.stationTitle) {
        contextLines.push(`Trạm khảo sát hiện tại: ${body.context.stationTitle}`);
      }
      if (body.context?.stationLocation) {
        contextLines.push(`Địa bàn khảo sát: ${body.context.stationLocation}`);
      }
      if (body.context?.stationFacts && body.context.stationFacts.length > 0) {
        contextLines.push(`Số liệu tham chiếu tại trạm: ${body.context.stationFacts.join('; ')}`);
      }

      const historyText = (body.history ?? [])
        .slice(-6)
        .map((m) => `${m.role === 'user' ? 'Học sinh' : 'Australia Geo AI'}: ${m.content}`)
        .join('\n');

      const promptParts = [
        contextLines.length > 0 ? `[BỐI CẢNH THỰC ĐỊA HIỆN TẠI]\n${contextLines.join('\n')}` : '',
        historyText ? `[LỊCH SỬ TRAO ĐỔI GẦN ĐÂY]\n${historyText}` : '',
        `[CÂU HỎI MỚI CỦA HỌC SINH]\n${userMessage}`,
      ].filter(Boolean);

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: promptParts.join('\n\n'),
        config: {
          systemInstruction: GEO_AI_SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Trợ lí chưa nhận được nội dung phản hồi hợp lệ từ mô hình. Vui lòng thử lại.',
        });
        return;
      }

      res.json({ reply });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      const status = typeof errObj?.status === 'number' ? errObj.status : 500;
      const message = errObj?.message || 'Lỗi kết nối dịch vụ Australia Geo AI.';

      if (status === 403 || status === 400) {
        res.status(status).json({
          error:
            'Khóa API không hợp lệ hoặc chưa được cấp quyền. Vui lòng kiểm tra GEMINI_API_KEY trong phần Settings > Secrets.',
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          error: 'Hệ thống đang nhận nhiều truy vấn cùng lúc. Vui lòng đợi ít giây rồi gửi lại câu hỏi.',
        });
        return;
      }

      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Australia Economic Virtual Field Trip server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
