import { useState } from 'react';
import { Form, Input, InputNumber, Button, Card, message, Typography, Row, Col } from 'antd';
import { AppstoreAddOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { appsAPI } from '../services/api';

const { Title, Text } = Typography;

const AddApplication = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { colors } = useTheme();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await appsAPI.createApp(values);
      message.success('Application added successfully');
      navigate('/');
    } catch (error) {
      message.error('Failed to add application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      padding: '24px',
      background: colors.background,
      minHeight: 'calc(100vh - 64px)'
    }}>
      <Card 
        style={{ 
          width: '100%',
          maxWidth: '800px',
          margin: '0 auto',
          borderRadius: '16px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          background: colors.cardBg
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          
          <Title level={2} style={{ margin: 0, color: colors.textPrimary }}><AppstoreAddOutlined style={{  color: colors.primary, marginRight: '16px' }} />New Application Details</Title>
          <Text type="secondary" style={{ fontSize: '16px', color: colors.textSecondary }}>Configure monitoring for your application</Text>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
          size="large"
        >
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label={<Text strong style={{ color: colors.textPrimary }}>Application Name</Text>}
                name="name"
                rules={[{ required: true, message: 'Please input the app name!' }]}
              >
                <Input 
                  placeholder="Enter application name"
                  style={{ borderRadius: '8px' }}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label={<Text strong style={{ color: colors.textPrimary }}>Polling Interval (seconds)</Text>}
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
            </Col>
          </Row>

          <Form.Item
            label={<Text strong style={{ color: colors.textPrimary }}>Health Check URL</Text>}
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
            label={<Text strong style={{ color: colors.textPrimary }}>Restart URL</Text>}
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

          <Form.Item style={{ marginTop: '24px' }}>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading} 
              block
              size="large"
              style={{
                background: `linear-gradient(135deg, ${colors.primary} 0%, #0050b3 100%)`,
                border: 'none',
                borderRadius: '8px',
                height: '48px',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              Add Application
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default AddApplication;