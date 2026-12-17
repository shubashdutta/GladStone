import React, { useState } from "react";

interface Tab {
  label: string;
}

interface CustomTabsProps {
  tabs: Tab[];
  children: React.ReactNode[];
  handlePreview: () => void;
  handleSubmit: (currentIndex: number) => void;
  setCurrentIndex: (index: number) => void;
  isPending?: boolean;
}

const CustomTabs: React.FC<CustomTabsProps> = ({
  tabs,
  children,
  handleSubmit,
  setCurrentIndex,
  isPending,
}) => {
  const [currentIndex, setCurrentIndexState] = useState(0);

  const goToTab = (index: number) => {
    setCurrentIndexState(index);
    setCurrentIndex(index);
  };

  const goBack = () => {
    if (currentIndex > 0) {
      goToTab(currentIndex - 1);
    }
  };

  const goNext = () => {
    if (currentIndex < tabs.length - 1) {
      goToTab(currentIndex + 1);
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-center gap-20 mb-6">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => goToTab(index)}
            className={`h-10 w-10 rounded-full transition duration-200 bg-gradient-to-br ${
              currentIndex === index
                ? "from-purple-500 to-purple-700 text-white"
                : "from-gray-300 to-gray-400 text-gray-700 hover:from-gray-400 hover:to-gray-500"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="p-6 rounded-lg shadow-lg">{children[currentIndex]}</div>
      <div className="flex space-x-6 mt-6">
        <button
          onClick={goBack}
          disabled={currentIndex === 0}
          className="px-6 py-3 bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg transition duration-200 disabled:opacity-50"
        >
          Back
        </button>
        {currentIndex === tabs.length - 1 ? (
          <>
            {/* <button
              onClick={handlePreview}
              className="px-6 py-3 bg-gradient-to-br from-green-500 to-green-700 text-white rounded-lg transition duration-200"
            >
              Preview
            </button> */}
            <button
              onClick={() => handleSubmit(currentIndex)}
              className="px-6 py-3 bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isPending}
            >
              {isPending ? (
                <span className="flex items-center gap-2" role="status">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Submitting...
                </span>
              ) : (
                "Submit"
              )}
            </button>
          </>
        ) : (
          <button
            onClick={goNext}
            className="px-6 py-3 bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg transition duration-200"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};

export default CustomTabs;
