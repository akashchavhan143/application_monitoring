import { useState, useEffect } from 'react';
import { Form, Input, InputNumber, Button, Card, message, Typography, Spin } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { appsAPI } from '../services/api';

const { Title, Text } = Typography;

const EditApplication = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchApp = async () => {
      try {
        const response = await appsAPI.getApp(id);
        form.setFieldsValue(response.data);
      } catch (error) {
        message.error('Failed to fetch application details');
        navigate('/');
      } finally {
        setFetchLoading(false);
      }
    };
    fetchApp();
  }, [id, form, navigate]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await appsAPI.updateApp(id, values);
      message.success('Application updated successfully');
      navigate('/');
    } catch (error) {
      message.error('Failed to update application');
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '60vh' 
      }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '24px',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      minHeight: 'calc(100vh - 64px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Card 
        style={{ 
          width: '100%',
          maxWidth: '600px',
          borderRadius: '16px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <EditOutlined style={{ fontSize: '48px', color: '#667eea', marginBottom: '16px' }} />
          <Title level={2} style={{ margin: 0, color: '#1f2937' }}>Edit Application</Title>
          <Text type="secondary" style={{ fontSize: '16px' }}>Update application monitoring configuration</Text>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
          size="large"
        >
          <Form.Item
            label={<Text strong>Application Name</Text>}
            name="name"
            rules={[{ required: true, message: 'Please input the app name!' }]}
          >
            <Input 
              placeholder="Enter application name"
              style={{ borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item
            label={<Text strong>Health Check URL</Text>}
            name="healthUrl"
            rules={[
              { required: true, message: 'Please input the health URL!' },
              { type: 'url', message: 'Please enter a valid URL!' }
            ]}
          >
            <Input 
              placeholder="https://example.com/health"
              style={{ borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item
            label={<Text strong>Restart URL</Text>}
            name="restartUrl"
            rules={[
              { required: true, message: 'Please input the restart URL!' },
              { type: 'url', message: 'Please enter a valid URL!' }
            ]}
          >
            <Input 
              placeholder="https://example.com/restart"
              style={{ borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item
            label={<Text strong>Polling Interval (seconds)</Text>}
            name="pollingInterval"
            rules={[{ required: true, message: 'Please input the polling interval!' }]}
          >
            <InputNumber 
              min={10} 
              max={3600} 
              placeholder="60"
              style={{ width: '100%', borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item style={{ marginTop: '32px' }}>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading} 
              block
              size="large"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                borderRadius: '8px',
                height: '48px',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              Update Application
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default EditApplication;