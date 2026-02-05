import { Card, Button, Space, Typography, Tooltip } from 'antd';
import { EyeOutlined, ReloadOutlined, ClockCircleOutlined } from '@ant-design/icons';
import StatusBadge from './StatusBadge';

const { Text, Title } = Typography;

const AppCard = ({ app, onViewDetails, onRestart }) => {
  const isDown = app.status === 'DOWN';
  
  return (
    <Card
      style={{ 
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        border: isDown ? '2px solid #fecaca' : '2px solid #d1fae5',
        background: isDown ? 'linear-gradient(135deg, #fef2f2 0%, #fecaca 100%)' : 'linear-gradient(135deg, #f0fdf4 0%, #d1fae5 100%)',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
      }}
      hoverable
      onClick={() => onViewDetails(app.id)}
    >
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <Title level={4} style={{ margin: 0, color: '#1f2937' }}>{app.name}</Title>
          <StatusBadge status={app.status} />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
          <ClockCircleOutlined style={{ color: '#6b7280', marginRight: '6px' }} />
          <Text type="secondary" style={{ fontSize: '13px' }}>
            {new Date(app.lastChecked).toLocaleString()}
          </Text>
        </div>
        
        <Text type="secondary" style={{ fontSize: '12px', display: 'block' }}>
          Polling: {app.pollingInterval}s
        </Text>
      </div>

      <Space size="small" style={{ width: '100%', justifyContent: 'space-between' }}>
        <Tooltip title="View application details">
          <Button 
            type="primary" 
            icon={<EyeOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(app.id);
            }}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '6px'
            }}
          >
            Details
          </Button>
        </Tooltip>
        
        <Tooltip title="Restart application">
          <Button 
            icon={<ReloadOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              onRestart(app.id);
            }}
            style={{
              borderRadius: '6px',
              borderColor: isDown ? '#ef4444' : '#10b981',
              color: isDown ? '#ef4444' : '#10b981'
            }}
          >
            Restart
          </Button>
        </Tooltip>
      </Space>
    </Card>
  );
};

export default AppCard;