// import { ReactNode, useState } from "react";
// import PermissionWrapper from "../../../layout/PermissionWrapper";

// interface Props {
//   children: (func: () => unknown, open: boolean) => ReactNode;
//   activecondition: boolean;
//   permissions: string[];
// }

// const SidebarLinkGroup: React.FC<Props> = ({
//   children,
//   activecondition,
//   permissions,
// }: Props) => {
//   const [open, setOpen] = useState(activecondition);

//   const handleClick = () => {
//     setOpen(!open);
//   };

//   return (
//     <PermissionWrapper permissions={permissions}>
//       <li
//         className={`px-3 py-3  rounded-r-2xl mb-0.5 last:mb-0  ${
//           activecondition && "bg-primaryDark"
//         }`}
//       >
//         {children(handleClick, open)}
//       </li>
//     </PermissionWrapper>
//   );
// };

// export default SidebarLinkGroup;

import { ReactNode, useState } from "react";

interface Props {
  children: (func: () => unknown, open: boolean) => ReactNode;
  activecondition: boolean;
  permissions?: string[];
}

const SidebarLinkGroup: React.FC<Props> = ({
  children,
  activecondition,
}: Props) => {
  const [open, setOpen] = useState(activecondition);

  const handleClick = () => {
    setOpen(!open);
  };

  return (
    <li
      className={`px-3 py-3  rounded-r-2xl mb-0.5 last:mb-0  ${
        activecondition && "bg-primaryDark"
      }`}
    >
      {children(handleClick, open)}
    </li>
  );
};

export default SidebarLinkGroup;
