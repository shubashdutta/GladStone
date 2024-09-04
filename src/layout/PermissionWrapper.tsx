import React from "react";
import { useAuthContext } from "../hooks/contextConsumer.hook";
import { getValue } from "../utils/object";
import { USER_ROLE } from "../config/permissions.config";

interface Props {
  permissions: string[];
  children: React.ReactNode;
}

const PermissionWrapper: React.FC<Props> = ({ permissions = [], children }) => {
  const { userProfile } = useAuthContext();
  const role = getValue(userProfile, "role.label");
  const userPermissions = getValue(userProfile, "role.scopes", []);

  if (role === USER_ROLE.superAdmin) return children

  const hasPermission = permissions.some((permission) =>
    userPermissions.includes(permission)
  );

  return hasPermission ? children : <></>
};

export default PermissionWrapper;
