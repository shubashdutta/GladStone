import {  useEffect } from "react";
import { getValue } from "../../utils/object";
import image from "../../assets/img/login/image.png";
import pattern from "../../assets/img/login/pattern.png";
import thunder from "../../assets/img/login/thunderbolt.png";
import { useForm } from "react-hook-form";
import { FiLock, FiUser } from "react-icons/fi";
import { useNavigate, useSearchParams } from "react-router-dom";
import { showSuccessMessage } from "../../utils/toast";
import PATH from "../../constants/path";
import { useForgotPasswordChange } from "../../hooks/auth.hook";

interface IFormInput {
  email: string;
  password: string;
  confirmPassword: string;
  code: string;
}

const ConfirmResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const email = searchParams.get("email") || "";
  const code = searchParams.get("code") || "";

  const { mutateAsync: confirmPasswordChange } = useForgotPasswordChange();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<IFormInput>();

  useEffect(() => {
    setValue("email", email);
    setValue("code", code);
  }, [email, code, setValue]);

  const onSubmit = async (data: IFormInput) => {
    try {
      const resData = {
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        code: data.code,
      };
      const response = await confirmPasswordChange(resData);
      showSuccessMessage(getValue(response, "message"));
      navigate(`${PATH.login}`);
    } catch (err) {
      showSuccessMessage(getValue(err, "message"));
    }
  };

  return (
    <>
      <div className="w-full min-h-screen flex flex-col lg:flex-row font-inter">
        {/* Left Section: Reset Password Form */}
        <div
          className={`flex-1 flex flex-col items-center justify-center text-black md:bg-surface`}
          style={{
            backgroundImage: window.innerWidth < 700 ? `url(${pattern})` : "",
          }}
        >
          <p className="md:block text-3xl text-white md:text-black pb-4 font-bold">
            Reset Your Password
          </p>
          <p className="hidden md:block text-xs ">
            Enter your new password
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="p-8 w-8/12 mx-auto grid gap-4"
          >
            <div>
              <label className="text-sm flex items-center bg-[#F0EDFFCC] min-h-10 pl-2 py-0 rounded-md">
                <FiUser className="mr-2" />
                <input
                  type="text"
                  placeholder="Email"
                  {...register("email", { required: true })}
                  className="bg-transparent w-full h-full p-2 m-0 rounded-md outline-none placeholder-text-black placeholder:text-md md:h-auto text-md focus-visible:bg-transparent"
                  readOnly
                />
              </label>
              {errors.email && (
                <p className="text-red-500 text-xs">* Email is required</p>
              )}
            </div>
            <div>
              <label className="text-sm min-h-10 flex items-center bg-[#F0EDFFCC] px-2 py-0 rounded-md">
                <FiLock className="mr-2" />
                <input
                  type="password"
                  placeholder="Password"
                  {...register("password", { required: true })}
                  className="bg-transparent w-full p-2 mt-2 rounded-md outline-none placeholder-text-black placeholder:text-md h-10 md:h-auto text-md"
                />
              </label>
              {errors.password && (
                <p className="text-red-500 text-xs">* Password is required</p>
              )}
            </div>
            <div>
              <label className="text-sm min-h-10 flex items-center bg-[#F0EDFFCC] px-2 py-0 rounded-md">
                <FiLock className="mr-2" />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  {...register("confirmPassword", { required: true })}
                  className="bg-transparent w-full p-2 mt-2 rounded-md outline-none placeholder-text-black placeholder:text-md h-10 md:h-auto text-md"
                />
              </label>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs">* Confirm Password is required</p>
              )}
            </div>
            <input
              type="hidden"
              {...register("code", { required: true })}
            />
            <button
              type="submit"
              className="bg-primary text-white p-2 rounded-md w-fit m-auto px-3 md:w-full mt-4"
            >
              Reset Password
            </button>
          </form>
        </div>

        {/* Right Section: Additional Content */}
        <div
          style={{
            backgroundImage: `url(${pattern})`,
            backgroundSize: "cover",
          }}
          className="hidden flex-1 bg-primary self-stretch md:flex items-center justify-center text-white overflow-hidden"
        >
          <div className="relative border border-surface backdrop-blur-sm p-8 bg-surface/20 shadow-md shadow-surface/20 rounded-2xl max-w-sm min-h-[70%]">
            <img
              src={image}
              className="h-full overflow-visible object-cover absolute bottom-0 right-0"
              alt="Image"
            />
            <img
              src={thunder}
              className="aspect-square rounded-full bg-surface p-1 md:p-4 shadow overflow-visible object-cover absolute h-10 -left-5 bottom-10 md:h-20 md:-left-10 hover:animate-wiggle-once"
              alt="Thunderbolt"
            />
            <p className="text-3xl font-bold pr-20">
              Empowering Your Workforce, Simplifying Your HR
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmResetPassword;
