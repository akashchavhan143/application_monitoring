import { Layout, Avatar, Badge, Space, Switch } from 'antd';
import { DashboardOutlined, AppstoreAddOutlined, BellOutlined, UserOutlined, TableOutlined, SunOutlined, MoonOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const { Header } = Layout;

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark, toggleTheme, colors } = useTheme();

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/table-view',
      icon: <TableOutlined />,
      label: 'Table View',
    },
    {
      key: '/add-app',
      icon: <AppstoreAddOutlined />,
      label: 'Add Application',
    },
  ];

  return (
    <Header style={{ 
      background: isDark ? '#1f2937' : '#ffffff',
      padding: '0 24px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
      borderBottom: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
      height: '74px',
      lineHeight: '74px'
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        height: '100%'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
          <div style={{ 
            color: isDark ? '#ffffff' : '#1f2937',
            fontSize: '20px', 
            fontWeight: 'bold',
            marginRight: '40px',
            display: 'flex',
            alignItems: 'center'
          }}>
            <DashboardOutlined style={{ marginRight: '8px', fontSize: '24px' }} />
            AppMonitor Pro
          </div>
          <div style={{ display: 'flex', height: '100%' }}>
            {menuItems.map(item => (
              <div
                key={item.key}
                onClick={() => navigate(item.key)}
                style={{
                  padding: '0 20px',
                  color: isDark ? '#ffffff' : '#1f2937',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  height: '100%',
                  borderBottom: location.pathname === item.key ? `3px solid ${colors.primary}` : '3px solid transparent',
                  transition: 'all 0.3s ease',
                  position: 'relative'
                }}
              >
                {item.icon}
                {item.label}
              </div>
            ))}
          </div>
        </div>
        <Space size="large">
          <Switch
            checked={isDark}
            onChange={toggleTheme}
            checkedChildren={<MoonOutlined />}
            unCheckedChildren={<SunOutlined />}
          />
          <Badge count={3} size="small">
            <BellOutlined style={{ color: isDark ? '#ffffff' : '#1f2937', fontSize: '18px' }} />
          </Badge>
          <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#87d068' }} />
        </Space>
      </div>
    </Header>
  );
};

export default Navbar;