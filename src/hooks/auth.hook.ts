import { useMutation } from "@tanstack/react-query";
import { post, postAuth, postWithToken } from "../api/client";

export const useCreateAccount = () =>
  useMutation({
    mutationFn: (body: object) => post({ url: "api/v1/user/create", body }),
  });

export const useLoginAccount = () =>
  useMutation({
    mutationFn: (body: object) => post({ url: "api/v1/user/login", body }),
  });

export const usePasswordResetRequest = () =>
  useMutation({
    mutationFn: (body: object) =>
      postWithToken({
        url: "api/v1/user/password-reset-request",
        body,
      }),
  });

export const useForgotPasswordChange = () =>
  useMutation({
    mutationFn: (body: object) =>
      postAuth({
        url: "api/v1/user/password-reset",
        body,
      }),
  });

export const useChangePassword = () =>
  useMutation({
    mutationFn: (body: object) =>
      postWithToken({
        url: "api/v1/user/change-password",
        body,
      }),
  });
