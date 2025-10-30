import { Outlet } from "react-router-dom";
import { HeaderComponent } from "./components/headerComponent";
import { SwitcherComponent } from "./components/switcherComponent";
import { useState } from "react";
import { SideBar } from "./components/sideBar";
export function DashboardLayout() {
  const [switcherState, setSwitchState] = useState(false);
  const changeSwitcherState = (newState) => {
    setSwitchState(newState);
  };
  return (
    <div>
      {switcherState && (
        <div>
          <SwitcherComponent closeFunc={() => changeSwitcherState(false)} isOpen={switcherState}/>
        </div>
      )}
      <div className="page">
        <HeaderComponent openSwitcher={() => changeSwitcherState(true)} />
        <SideBar/>
        <Outlet/>
      </div>
    </div>
  );
}
