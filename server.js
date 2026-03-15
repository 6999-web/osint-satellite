import express from 'express';
import axios from 'axios';
import cors from 'cors';
import multer from 'multer';
import FormData from 'form-data';

const app = express();
const port = 39999;
// 使用内存存储，确保 req.file.buffer 可用
const upload = multer({ storage: multer.memoryStorage() });

// Dify 配置
const DIFY_API_KEY = 'app-SCxnNtklb40S9e00YSXzJrWu';
const DIFY_BASE_URL = 'http://101.37.24.171/v1';

app.use(cors());
app.use(express.json());

// 1. 文件上传代理
app.post('/v1/files/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      res.status(400).json({ message: '未收到文件，请选择文件后重试' });
      return;
    }
    const formData = new FormData();
    formData.append('file', req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });
    formData.append('user', req.body.user || 'admin');

    const response = await axios.post(`${DIFY_BASE_URL}/files/upload`, formData, {
      headers: {
        ...formData.getHeaders(),
        'Authorization': `Bearer ${DIFY_API_KEY}`,
      },
      timeout: 30000,
      maxBodyLength: Infinity,
      maxContentLength: Infinity,
    });
    res.json(response.data);
  } catch (error) {
    const status = error.response?.status ?? 500;
    const data = error.response?.data ?? { message: error.message };
    console.error('Upload Proxy Error:', status, data);
    if (status === 500) {
      res.status(502).json({
        message: '分析服务暂时不可用，请稍后重试',
        detail: process.env.NODE_ENV === 'development' ? (data.message || data) : undefined,
      });
    } else {
      res.status(status).json(data);
    }
  }
});

// 2. 工作流运行代理
app.post('/v1/workflows/run', async (req, res) => {
  try {
    const response = await axios.post(`${DIFY_BASE_URL}/workflows/run`, req.body, {
      headers: {
        'Authorization': `Bearer ${DIFY_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });
    res.json(response.data);
  } catch (error) {
    console.error('Workflow Proxy Error:', error.response?.data || error.message);
    res.status(error.response?.status || 500).json(error.response?.data || { message: error.message });
  }
});

app.listen(port, () => {
  console.log(`Backend security proxy running at http://localhost:${port}`);
});
