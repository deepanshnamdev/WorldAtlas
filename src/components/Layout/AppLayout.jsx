import { Outlet } from "react-router-dom";
import { Footer } from "../Ui/Footer";
import { Headers } from "../Ui/Headers";

export const AppLayout = () => {
  return (
    <>
      <Headers />
      <Outlet />
      {/* jo bhi daya hoga vo <Header/> or <footer> ke bitch me aye ga aoutlet ki help se */}
      <Footer />
    </>
  );
};
