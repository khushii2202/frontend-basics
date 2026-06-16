import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";

const { Header, Content } = Layout;

const MainLayout = () => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          padding: 0,
        }}>
        <Navbar />
      </Header>

      <Content style={{ padding: 24 }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default MainLayout;
