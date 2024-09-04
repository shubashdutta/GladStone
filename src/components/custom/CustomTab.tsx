import {  useEffect, useState } from "react";
import Dates from "../dates/Dates";

interface Props {
  id: string | undefined;
  children: React.ReactNode[];
  style?: string;
  dateshow?: boolean;
  tabMap: { [key: string]: number };
}

const CustomTab: React.FC<Props> = ({ id, children, style, dateshow, tabMap }) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  // Effect to update activeTab when id prop changes
  useEffect(() => {
    if (id && tabMap[id] !== undefined) {
      setActiveTab(tabMap[id]);
    }
  }, [id, tabMap]);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
  };

  return (
    <>
      <div className={`flex-col gap-24 ${style}`}>
        <div className="flex justify-end">
          <div className="flex space-x-10 w-full">
            {Object.keys(tabMap).map((tabKey) => (
              <div
                key={tabKey}
                className={`tab-item hover:cursor-pointer pb-5${
                  activeTab === tabMap[tabKey] ? " active" : ""
                }`}
                onClick={() => handleTabClick(tabMap[tabKey])}
              >
                {tabKey}
                {activeTab === tabMap[tabKey] && (
                  <div className="pt-2 transition-all duration-1000 ease-in">
                    <hr className="border-2 rounded-full border-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div>{dateshow && <Dates />}</div>
        </div>

        <div className="tab-content">{children[activeTab]}</div>
      </div>
    </>
  );
};

export default CustomTab;
/* const tabMap = {
  {id:"1",heading:"Process"},
  {id:"2",heading:"Completed"},
} */