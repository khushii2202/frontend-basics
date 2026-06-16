import { Button } from "antd";
import { getTest } from "../../services/testService";
import { showSuccessToast, showErrorToast } from "../../utils/toast";

const Home = () => {
  const handleTestApi = async () => {
    try {
      const response: any = await getTest();

      console.log(response);

      showSuccessToast(response.data);
    } catch (error: any) {
      showErrorToast(error?.message || "Something went wrong");
    }
  };

  return (
    <>
      <h1>Dashboard</h1>

      <Button type="primary" onClick={handleTestApi}>
        Call Test API
      </Button>
    </>
  );
};

export default Home;
