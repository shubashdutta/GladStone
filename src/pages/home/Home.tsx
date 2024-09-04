import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/login");
  }, [navigate]);
  return <div className="h-[200vh]  w-full overflow-y-auto">dsasdasdasd</div>;
};

export default Home;
