import React, { useState } from "react";

type Tab = {
  label: string;
  content: React.ReactNode;
};

type CustomTabProps = {
  tabs: Tab[];
};

const BasicTab: React.FC<CustomTabProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <>
      {/*  <button
            key={index}
            className={`tab-button text-lg font-semibold ${activeTab === index ? 'active text-primaryText' : 'text-secondaryText'}`}
            onClick={() => setActiveTab(index)}
          >
            {tab.label}
          
          </button> */}
      <div className="custom-tab-container">
        <div className="tab-buttons flex gap-10">
          {tabs.map((tab, index) => (
            <div
              key={index}
              className={`tab-button text-base font-semibold hover:cursor-pointer ${
                activeTab === index
                  ? "active text-primaryText"
                  : "text-secondaryText"
              }`}
              onClick={() => setActiveTab(index)}
            >
              {tab.label}
              {activeTab === index ? (
                <div className="pt-2 transition-all duration-1000 ease-in">
                  <hr className="border-2 rounded-full border-primary" />
                </div>
              ) : (
                ""
              )}
            </div>
          ))}
        </div>
        <div className="tab-content pt-5">{tabs[activeTab].content}</div>
      </div>
    </>
  );
};

export default BasicTab;
