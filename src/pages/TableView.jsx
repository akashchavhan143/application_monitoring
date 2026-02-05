import { useState, useEffect } from 'react';
import { Button, message, Spin, Card, Typography, Space, Table, Popconfirm, Tag } from 'antd';
import { PlusOutlined, TableOutlined, EyeOutlined, EditOutlined, DeleteOutlined, ReloadOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import StatusBadge from '../components/StatusBadge';
import { appsAPI } from '../services/api';

const { Title, Text } = Typography;

const TableView = () => {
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

  const handleDelete = async (appId) => {
    try {
      await appsAPI.deleteApp(appId);
      message.success('Application deleted successfully');
      fetchApps();
    } catch (error) {
      message.error('Failed to delete application');
    }
  };

  const handleViewDetails = (appId) => {
    navigate(`/app/${appId}`);
  };

  const handleEdit = (appId) => {
    navigate(`/edit-app/${appId}`);
  };

  const columns = [
    {
      title: 'Application Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      width: 200,
      fixed: 'left',
      render: (text) => <Text strong style={{ color: colors.textPrimary }}>{text}</Text>
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <StatusBadge status={status} />,
      filters: [
        { text: 'UP', value: 'UP' },
        { text: 'DOWN', value: 'DOWN' },
      ],
      onFilter: (value, record) => record.status === value,
      width: 100,
    },
    {
      title: 'Health URL',
      dataIndex: 'healthUrl',
      key: 'healthUrl',
      ellipsis: true,
      width: 300,
      render: (url) => (
        <Text copyable={{ text: url }} style={{ color: colors.textSecondary }}>
          {url}
        </Text>
      )
    },
    {
      title: 'Restart URL',
      dataIndex: 'restartUrl',
      key: 'restartUrl',
      ellipsis: true,
      width: 300,
      render: (url) => (
        <Text copyable={{ text: url }} style={{ color: colors.textSecondary }}>
          {url}
        </Text>
      )
    },
    {
      title: 'Polling Interval',
      dataIndex: 'pollingInterval',
      key: 'pollingInterval',
      render: (interval) => <Tag color="blue">{interval}s</Tag>,
      sorter: (a, b) => a.pollingInterval - b.pollingInterval,
      width: 120,
    },
    {
      title: 'Last Checked',
      dataIndex: 'lastChecked',
      key: 'lastChecked',
      render: (date) => (
        <div>
          <div>{new Date(date).toLocaleDateString()}</div>
          <Text style={{ color: colors.textSecondary, fontSize: '12px' }}>
            {new Date(date).toLocaleTimeString()}
          </Text>
        </div>
      ),
      sorter: (a, b) => new Date(a.lastChecked) - new Date(b.lastChecked),
      width: 150,
    },
    {
      title: 'Actions',
      key: 'actions',
      align:"center",
      fixed: 'right',
      width: 280,
      render: (_, record) => (
        <Space size="small">
              <Button
            size="small"
            icon={<ReloadOutlined />}
            onClick={() => handleRestart(record.id)}
            style={{
              borderColor: record.status === 'DOWN' ? '#ef4444' : '#10b981',
              color: record.status === 'DOWN' ? '#ef4444' : '#10b981'
            }}
          >
            Restart
          </Button>
          <Button
            type="primary"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetails(record.id)}
            style={{
              background: `linear-gradient(135deg, ${colors.primary} 0%, #0050b3 100%)`,
              border: 'none'
            }}
          >
          
          </Button>
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record.id)}
          >
          
          </Button>
      
          <Popconfirm
            title="Delete Application"
            description="Are you sure you want to delete this application?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              size="small"
              danger
              icon={<DeleteOutlined />}
            >
           
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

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

  return (
    <div style={{ 
      padding: '24px',
      background: colors.background,
      minHeight: 'calc(100vh - 64px)'
    }}>
      {/* Header Section */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <Title level={2} style={{ margin: 0, color: colors.textPrimary }}>
              <TableOutlined style={{ marginRight: '12px', color: colors.primary }} />
              Applications Table View
            </Title>
            <Text type="secondary" style={{ fontSize: '16px', color: colors.textSecondary }}>Detailed table view with full application management</Text>
          </div>
          <Button 
            type="primary" 
            size="large"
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
        
        <Space>
          <Text style={{ color: colors.textSecondary }}>
            <ReloadOutlined spin /> Auto-refresh every 5 seconds
          </Text>
          <Text style={{ color: colors.textSecondary }}>•</Text>
          <Text style={{ color: colors.textSecondary }}>
            Total: {apps.length} applications
          </Text>
        </Space>
      </div>

      {/* Table */}
      <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', background: colors.cardBg }}>
        {apps.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px' }}>
            <TableOutlined style={{ fontSize: '64px', color: '#d1d5db', marginBottom: '16px' }} />
            <Title level={4} type="secondary">No Applications Found</Title>
            <Text type="secondary">Get started by adding your first application to monitor</Text>
            <br /><br />
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              onClick={() => navigate('/add-app')}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                borderRadius: '8px'
              }}
            >
              Add Your First Application
            </Button>
          </div>
        ) : (
          <Table
            columns={columns}
            dataSource={apps}
            rowKey="id"
            pagination={{ 
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} applications`
            }}
            scroll={{ x: 1200 }}
            size="middle"
            className={colors.cardBg === '#2a2a3e' ? 'ant-table-dark' : ''}
            rowClassName={(record) => 
              record.status === 'DOWN' ? 'table-row-down' : 'table-row-up'
            }
          />
        )}
      </Card>
    </div>
  );
};

export default TableView;