import { useState } from "react";
import { GoTriangleDown } from "react-icons/go";

const Others = () => {
  const [show, setShow] = useState(false);
  return (
    <div className="px-8 pt-10">
      <h1 className="text-2xl font-semibold text-primary pb-8">Others</h1>
      <div
        onClick={() => setShow(!show)}
        className="rounded p-3 border flex justify-between"
      >
        <div>
          <h1 className="text-xl font-semibold pb-3">Password Bank</h1>
          <p className="text-md">Keep your password Safe and Sound</p>
        </div>
        <div>
          <GoTriangleDown
            className={
              "text-2xl transition-all text-primary " +
              (show ? "" : "rotate-180")
            }
          />
        </div>
      </div>
      <div
        className={
          "pt-10 overflow-hidden transition-all  " +
          (show ? "max-h-[400vh]" : " max-h-0")
        }
      >
        <table className="w-full overflow-hidden rounded-md border  border-primary ">
          <thead>
            <tr className="bg-primary text-white">
              <th className="border border-primary text-xs p-2">S.N</th>
              <th className="border border-primary text-xs p-2">Title</th>
              <th className="border border-primary text-xs p-2">Username</th>
              <th className="border border-primary text-xs p-2">Password</th>
            </tr>
          </thead>
          <tbody className="border">
            <tr>
              <td className="border border-primary text-xs p-2 text-center">
                1
              </td>
              <td className="border border-primary text-xs p-2 text-center">
                Gladstone
              </td>
              <td className="border border-primary text-xs p-2 text-center">
                Dawa Tamang
              </td>
              <td className="border border-primary text-xs p-2 text-center">
                Dawaglad123
              </td>
            </tr>
            <tr>
              <td className="border border-primary text-xs p-2 text-center">
                2
              </td>
              <td className="border border-primary text-xs p-2 text-center"></td>
              <td className="border border-primary text-xs p-2 text-center"></td>
              <td className="border border-primary text-xs p-2 text-center"></td>
            </tr>
            <tr>
              <td className="border border-primary text-xs p-2 text-center">
                3
              </td>
              <td className="border border-primary text-xs p-2 text-center"></td>
              <td className="border border-primary text-xs p-2 text-center"></td>
              <td className="border border-primary text-xs p-2 text-center"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Others;
