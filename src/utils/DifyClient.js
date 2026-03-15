import axios from 'axios';

// Dify API 配置
const BASE_URL = '/api/v1';

/**
 * 文件解析上传接口
 * 路径逻辑: /dify/v1/files/upload -> http://101.37.24.171/v1/files/upload
 */
export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('user', 'osint_admin_' + Date.now()); // 使用动态用户ID

  try {
    const response = await axios.post(`${BASE_URL}/files/upload`, formData, {
      timeout: 30000,
    });
    return response.data;
  } catch (err) {
    const msg = err.response?.data?.message || err.message || '上传失败';
    throw new Error(typeof msg === 'string' ? msg : '文件上传失败，请重试');
  }
};

/**
 * 工作流执行接口
 * 路径逻辑: /dify/v1/workflows/run -> http://101.37.24.171/v1/workflows/run
 */
export const runWorkflow = async (fileId) => {
  const response = await axios.post(`${BASE_URL}/workflows/run`, {
    inputs: {
      image: {
        type: 'file',
        transfer_method: 'local_file',
        upload_file_id: fileId
      }
    },
    response_mode: 'blocking',
    user: 'osint_admin_001'
  });
  return response.data;
};
