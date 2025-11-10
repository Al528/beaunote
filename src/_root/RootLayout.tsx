import { Outlet } from "react-router-dom";
const RootLayout = () => {
  return (
    <div className="font-mono">
      <Outlet />
    </div>
  );
};

export default RootLayout;
