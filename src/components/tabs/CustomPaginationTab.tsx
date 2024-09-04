import { NavLink } from "react-router-dom";

interface Page {
  name: string;
  path: string;
}

interface Props {
  pages: Page[];
}

const CustomPaginationTab: React.FC<Props> = ({ pages }) => {
  return (
    <div className="flex gap-5  mb-4">
      {pages.map((page) => (
        <NavLink
          key={page.path}
          to={page.path}
          className={({ isActive }) =>
            `px-4 py-2 ${
              isActive
                ? "border-b-2 border-blue-500 text-blue-500"
                : "border-b-2 border-transparent text-gray-500"
            }`
          }
        >
          {page.name}
        </NavLink>
      ))}
    </div>
  );
};

export default CustomPaginationTab;
