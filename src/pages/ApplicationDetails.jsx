import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Statistic, Row, Col, message, Spin, Typography, Space, Divider } from 'antd';
import { ArrowLeftOutlined, ReloadOutlined, LinkOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useTheme } from '../contexts/ThemeContext';
import StatusBadge from '../components/StatusBadge';
import { appsAPI } from '../services/api';

const { Title, Text } = Typography;

const ApplicationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [app, setApp] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const { colors } = useTheme();

  const fetchAppDetails = async () => {
    try {
      const [appResponse, metricsResponse] = await Promise.all([
        appsAPI.getApp(id),
        appsAPI.getMetrics(id)
      ]);
      setApp(appResponse.data);
      setMetrics(metricsResponse.data);
    } catch (error) {
      message.error('Failed to fetch application details');
    } finally {
      setLoading(false);
    }
  };

  const handleRestart = async () => {
    try {
      await appsAPI.restartApp(id);
      message.success('Application restart initiated');
      fetchAppDetails();
    } catch (error) {
      message.error('Failed to restart application');
    }
  };

  useEffect(() => {
    fetchAppDetails();
    const interval = setInterval(fetchAppDetails, 5000);
    return () => clearInterval(interval);
  }, [id]);

  if (loading) {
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

  if (!app) {
    return (
      <div style={{ textAlign: 'center', padding: '48px' }}>
        <Title level={3}>Application not found</Title>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '24px',
      background: colors.background,
      minHeight: 'calc(100vh - 64px)'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <Space size="large">
          <Button 
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/')}
            style={{ borderRadius: '8px' }}
          >
            Back to Dashboard
          </Button>
          <Button 
            type="primary"
            icon={<ReloadOutlined />}
            onClick={handleRestart}
            style={{
              background: `linear-gradient(135deg, ${colors.primary} 0%, #0050b3 100%)`,
              border: 'none',
              borderRadius: '8px'
            }}
          >
            Restart Application
          </Button>
        </Space>
      </div>

      {/* Application Info */}
      <Card 
        style={{ 
          marginBottom: '24px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          background: colors.cardBg
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <Title level={2} style={{ margin: 0, color: colors.textPrimary }}>{app.name.toUpperCase()}</Title>
          <StatusBadge status={app.status} />
        </div>
        
        <Row gutter={[24, 16]}>
          <Col xs={24} md={12}>
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <div>
                <Text strong style={{ color: colors.textPrimary }}>Health Check URL:</Text>
                <br />
                <Text copyable style={{ color: colors.textSecondary }}>
                  <LinkOutlined style={{ marginRight: '6px' }} />
                  {app.healthUrl}
                </Text>
              </div>
              <div>
                <Text strong style={{ color: colors.textPrimary }}>Restart URL:</Text>
                <br />
                <Text copyable style={{ color: colors.textSecondary }}>
                  <LinkOutlined style={{ marginRight: '6px' }} />
                  {app.restartUrl}
                </Text>
              </div>
            </Space>
          </Col>
          <Col xs={24} md={12}>
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <div>
                <Text strong style={{ color: colors.textPrimary }}>Last Checked:</Text>
                <br />
                <Text style={{ color: colors.textSecondary }}>
                  <ClockCircleOutlined style={{ marginRight: '6px' }} />
                  {new Date(app.lastChecked).toLocaleString()}
                </Text>
              </div>
              <div>
                <Text strong style={{ color: colors.textPrimary }}>Polling Interval:</Text>
                <br />
                <Text style={{ color: colors.textSecondary }}>{app.pollingInterval} seconds</Text>
              </div>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Metrics */}
      {metrics && (
        <Card 
          title={<Title level={3} style={{ margin: 0, color: colors.textPrimary }}>PERFORMANCE METRICS</Title>}
          style={{ 
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            background: colors.cardBg
          }}
        >
          <Row gutter={[24, 24]}>
            <Col xs={24} sm={8}>
              <div style={{ 
                padding: '20px',
                borderRadius: '12px',
                background: colors.cardBg === '#2a2a3e' 
                  ? 'linear-gradient(135deg, #065f46 0%, #047857 100%)'
                  : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: 'white',
                textAlign: 'center',
                boxShadow: colors.cardBg === '#2a2a3e'
                  ? '0 4px 12px rgba(6, 95, 70, 0.3)'
                  : '0 4px 12px rgba(16, 185, 129, 0.3)'
              }}>
                <div style={{ fontSize: '14px', marginBottom: '8px', opacity: 0.9 }}>CPU USAGE</div>
                <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{metrics.cpuUsage}%</div>
              </div>
            </Col>
            <Col xs={24} sm={8}>
              <div style={{ 
                padding: '20px',
                borderRadius: '12px',
                background: colors.cardBg === '#2a2a3e'
                  ? 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%)'
                  : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                color: 'white',
                textAlign: 'center',
                boxShadow: colors.cardBg === '#2a2a3e'
                  ? '0 4px 12px rgba(30, 58, 138, 0.3)'
                  : '0 4px 12px rgba(59, 130, 246, 0.3)'
              }}>
                <div style={{ fontSize: '14px', marginBottom: '8px', opacity: 0.9 }}>MEMORY USAGE</div>
                <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{metrics.memoryUsage} MB</div>
              </div>
            </Col>
            <Col xs={24} sm={8}>
              <div style={{ 
                padding: '20px',
                borderRadius: '12px',
                background: colors.cardBg === '#2a2a3e'
                  ? 'linear-gradient(135deg, #92400e 0%, #d97706 100%)'
                  : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                color: 'white',
                textAlign: 'center',
                boxShadow: colors.cardBg === '#2a2a3e'
                  ? '0 4px 12px rgba(146, 64, 14, 0.3)'
                  : '0 4px 12px rgba(245, 158, 11, 0.3)'
              }}>
                <div style={{ fontSize: '14px', marginBottom: '8px', opacity: 0.9 }}>RESPONSE TIME</div>
                <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{metrics.responseTime} ms</div>
              </div>
            </Col>
          </Row>
        </Card>
      )}
      
      {/* Logs */}
      <Card 
        title={<Title level={3} style={{ margin: 0, color: colors.textPrimary }}>APPLICATION LOGS</Title>}
        style={{ 
          marginTop: '24px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          background: colors.cardBg
        }}
      >
        <div style={{ 
          background: colors.cardBg === '#2a2a3e' ? '#1a1a1a' : '#f5f5f5',
          padding: '16px',
          borderRadius: '8px',
          fontFamily: 'monospace',
          fontSize: '12px',
          maxHeight: '300px',
          overflowY: 'auto',
          color: colors.textPrimary
        }}>
          <div style={{ color: '#10b981' }}>[2024-01-15 10:30:15] INFO: Application started successfully</div>
          <div style={{ color: colors.textSecondary }}>[2024-01-15 10:30:16] DEBUG: Database connection established</div>
          <div style={{ color: '#1890ff' }}>[2024-01-15 10:30:17] INFO: Health check endpoint responding</div>
          <div style={{ color: colors.textSecondary }}>[2024-01-15 10:30:18] DEBUG: Cache initialized</div>
          <div style={{ color: '#f59e0b' }}>[2024-01-15 10:30:19] WARN: High memory usage detected</div>
          <div style={{ color: colors.textSecondary }}>[2024-01-15 10:30:20] DEBUG: Garbage collection completed</div>
          <div style={{ color: '#10b981' }}>[2024-01-15 10:30:21] INFO: Request processed successfully</div>
          <div style={{ color: '#ef4444' }}>[2024-01-15 10:30:22] ERROR: Failed to connect to external service</div>
          <div style={{ color: colors.textSecondary }}>[2024-01-15 10:30:23] DEBUG: Retrying connection...</div>
          <div style={{ color: '#10b981' }}>[2024-01-15 10:30:24] INFO: Connection restored</div>
        </div>
      </Card>
    </div>
  );
};



export default ApplicationDetails;