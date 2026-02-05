import { Tag } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const StatusBadge = ({ status }) => {
  const isUp = status === 'UP';
  
  return (
    <Tag 
      icon={isUp ? <CheckCircleOutlined /> : <CloseCircleOutlined />}
      color={isUp ? 'success' : 'error'}
      style={{
        borderRadius: '20px',
        padding: '4px 12px',
        fontSize: '12px',
        fontWeight: 'bold',
        border: 'none'
      }}
    >
      {status}
    </Tag>
  );
};

export default StatusBadge;