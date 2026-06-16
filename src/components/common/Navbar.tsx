import { Menu } from "antd";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <Menu
      mode="horizontal"
      items={[
        {
          key: "/",
          label: "Home",
        },
      ]}
      onClick={({ key }) => navigate(key)}
    />
  );
};

export default Navbar;
