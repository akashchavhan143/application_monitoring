import { useState, useEffect } from 'react';
import { Button, Row, Col, message, Spin, Card, Statistic, Typography, Space } from 'antd';
import { PlusOutlined, AppstoreOutlined, CheckCircleOutlined, CloseCircleOutlined, ReloadOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import StatusBadge from '../components/StatusBadge';
import { appsAPI } from '../services/api';

const { Title, Text } = Typography;

const Dashboard = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { colors } = useTheme();

  const fetchApps = async () => {
    try {
      const response = await appsAPI.getApps();
      setApps(response.data);
    } catch (error) {
      message.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleRestart = async (appId) => {
    try {
      await appsAPI.restartApp(appId);
      message.success('Application restart initiated');
      fetchApps();
    } catch (error) {
      message.error('Failed to restart application');
    }
  };

  const handleEdit = (appId) => {
    navigate(`/edit-app/${appId}`);
  };

  const handleViewDetails = (appId) => {
    navigate(`/app/${appId}`);
  };

  useEffect(() => {
    fetchApps();
    const interval = setInterval(fetchApps, 5000);
    return () => clearInterval(interval);
  }, []);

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

  const upApps = apps.filter(app => app.status === 'UP').length;
  const downApps = apps.filter(app => app.status === 'DOWN').length;
  const upPercentage = apps.length > 0 ? (upApps / apps.length) * 100 : 0;

  return (
    <div style={{ 
      padding: '24px',
      background: colors.background,
      minHeight: 'calc(100vh - 64px)'
    }}>
      {/* Header Section */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <Title level={2} style={{ margin: 0, color: colors.textPrimary }}>
              <AppstoreOutlined style={{ marginRight: '12px', color: colors.primary }} />
              Application Dashboard
            </Title>
            <Text type="secondary" style={{ fontSize: '16px', color: colors.textSecondary }}>Monitor and manage your applications in real-time</Text>
          </div>
          <Button 
            type="primary" 
           size='large'
            icon={<PlusOutlined />}
            onClick={() => navigate('/add-app')}
            style={{
              background: `linear-gradient(135deg, ${colors.primary} 0%, #0050b3 100%)`,
              border: 'none',
              borderRadius: '8px',
            
              fontSize: '16px'
            }}
          >
            New Application
          </Button>
        </div>

        {/* Enhanced Stats Cards */}
        <Row gutter={[24, 24]}>
          <Col xs={24} sm={12} lg={6}>
            <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center', background: colors.cardBg, height: '120px', display: 'flex', alignItems: 'center' }}>
              <Statistic
                title={<span style={{ color: colors.textSecondary, fontWeight: 'bold', fontSize: '16px' }}>TOTAL APPLICATIONS</span>}
                value={apps.length}
                prefix={<AppstoreOutlined style={{ color: colors.primary }} />}
                valueStyle={{ color: colors.textPrimary, fontSize: '32px', fontWeight: 'bold' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center', background: colors.cardBg, height: '120px', display: 'flex', alignItems: 'center' }}>
              <Statistic
                title={<span style={{ color: colors.textSecondary, fontWeight: 'bold', fontSize: '16px' }}>ONLINE SERVICES</span>}
                value={upApps}
                prefix={<CheckCircleOutlined style={{ color: '#10b981' }} />}
                valueStyle={{ color: '#10b981', fontSize: '32px', fontWeight: 'bold' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center', background: colors.cardBg, height: '120px', display: 'flex', alignItems: 'center' }}>
              <Statistic
                title={<span style={{ color: colors.textSecondary, fontWeight: 'bold', fontSize: '16px' }}>OFFLINE SERVICES</span>}
                value={downApps}
                prefix={<CloseCircleOutlined style={{ color: '#ef4444' }} />}
                valueStyle={{ color: '#ef4444', fontSize: '32px', fontWeight: 'bold' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center', background: colors.cardBg, height: '120px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Statistic
                title={<span style={{ color: colors.textSecondary, fontWeight: 'bold', fontSize: '16px' }}>SYSTEM HEALTH</span>}
                value={upPercentage.toFixed(0)}
                suffix="%"
                valueStyle={{ color: upPercentage > 80 ? '#10b981' : upPercentage > 50 ? '#f59e0b' : '#ef4444', fontSize: '32px', fontWeight: 'bold' }}
              />
            </Card>
          </Col>
        </Row>
      </div>

      {/* Applications Grid */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <Title level={3} style={{ margin: 0, color: colors.textPrimary }}>APPLICATIONS OVERVIEW</Title>
          <Space>
            <Text style={{ color: colors.textSecondary }}>
              <ReloadOutlined spin /> Auto-refresh every 5 seconds
            </Text>
          </Space>
        </div>
        
        {apps.length === 0 ? (
          <Card style={{ textAlign: 'center', padding: '48px', borderRadius: '12px', background: colors.cardBg }}>
            <AppstoreOutlined style={{ fontSize: '64px', color: colors.textSecondary, marginBottom: '16px' }} />
            <Title level={4} style={{ color: colors.textSecondary }}>No Applications Found</Title>
            <Text style={{ color: colors.textSecondary }}>Get started by adding your first application to monitor</Text>
            <br /><br />
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              onClick={() => navigate('/add-app')}
              style={{
                background: `linear-gradient(135deg, ${colors.primary} 0%, #764ba2 100%)`,
                border: 'none',
                borderRadius: '8px'
              }}
            >
              Add Your First Application
            </Button>
          </Card>
        ) : (
          <Row gutter={[24, 24]}>
            {apps.map(app => (
              <Col key={app.id} xs={24} sm={12} lg={6}>
                <Card
                  style={{ 
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    border: `1px solid ${app.status === 'DOWN' ? '#dc2626' : '#059669'}`,
                    background: app.status === 'DOWN' ? colors.downBg : colors.upBg,
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    height: '180px',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                  hoverable
                  onClick={() => handleViewDetails(app.id)}
                  bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <Title level={4} style={{ margin: 0, color: colors.textPrimary }}>{app.name.toUpperCase()}</Title>
                      <StatusBadge status={app.status} />
                    </div>
                    
                    <Text style={{ fontSize: '12px', color: colors.textSecondary, display: 'block', marginBottom: '8px' }}>
                      Last checked: {new Date(app.lastChecked).toLocaleString()}
                    </Text>
                  </div>

                  <Space size="small" style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Button 
                      type="primary" 
                   
                      icon={<EyeOutlined />}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetails(app.id);
                      }}
                      style={{
                        background: `linear-gradient(135deg, ${colors.primary} 0%, #0050b3 100%)`,
                        border: 'none',
                        borderRadius: '6px'
                      }}
                    >
                      Details
                    </Button>
                    
                    <Button 

                      icon={<ReloadOutlined />}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRestart(app.id);
                      }}
                      style={{
                        borderRadius: '6px',
                        borderColor: app.status === 'DOWN' ? '#ef4444' : '#10b981',
                        color: app.status === 'DOWN' ? '#ef4444' : '#10b981'
                      }}
                    >
                      Restart
                    </Button>
                  </Space>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );
};

export default Dashboard;