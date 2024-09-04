import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import { FaArrowRightLong } from "react-icons/fa6";
import PATH from "../../../constants/path";

const ResourceOverview: React.FC = () => {
  return (
    <>
      <div className="flex flex-col px-5 py-4">
        <span className="text-base text-primaryText font-medium pb-2">
          Resource Overview
        </span>
        <div className="flex flex-col gap-2">
          <Link to={PATH.department}>
            <div className="border flex items-center justify-between px-3 py-2 rounded-xl hover:cursor-pointer">
              <div className="flex gap-1 items-center">
                <div className="border bg-primary w-1 rounded-full h-10"></div>
                <span className="text-sm text-primaryText">Department</span>
              </div>
              <div>
                <FaArrowRightLong className="text-primary" />
              </div>
            </div>
          </Link>
          <Link to={PATH.joblist}>
            <div className="border flex items-center justify-between px-3 py-2 rounded-xl hover:cursor-pointer">
              <div className="flex gap-1 items-center">
                <div className="border bg-primary w-1 rounded-full h-10"></div>
                <span className="text-sm text-primaryText">Job Titles</span>
              </div>
              <div>
                <FaArrowRightLong className="text-primary" />
              </div>
            </div>
          </Link>
          <Link to={PATH.tawjeeh}>
            <div className="border flex items-center justify-between px-3 py-2 rounded-xl hover:cursor-pointer">
              <div className="flex gap-1 items-center">
                <div className="border bg-primary w-1 rounded-full h-10"></div>
                <span className="text-sm text-primaryText">Tawjeeh</span>
              </div>
              <div>
                <FaArrowRightLong className="text-primary" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
};

export default ResourceOverview;
