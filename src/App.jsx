import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout, ConfigProvider, theme } from 'antd';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import TableView from './pages/TableView';
import AddApplication from './pages/AddApplication';
import EditApplication from './pages/EditApplication';
import ApplicationDetails from './pages/ApplicationDetails';
import 'antd/dist/reset.css';
import './App.css';

const { Content } = Layout;

const AppContent = () => {
  const { isDark } = useTheme();
  
  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <Router>
        <Layout style={{ minHeight: '100vh' }}>
          <Navbar />
          <Content>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/table-view" element={<TableView />} />
              <Route path="/add-app" element={<AddApplication />} />
              <Route path="/edit-app/:id" element={<EditApplication />} />
              <Route path="/app/:id" element={<ApplicationDetails />} />
            </Routes>
          </Content>
        </Layout>
      </Router>
    </ConfigProvider>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;