import { useForm } from "react-hook-form";
import { FiLock, FiUser } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import image from "../../assets/img/login/image.png";
import pattern from "../../assets/img/login/pattern.png";
import thunder from "../../assets/img/login/thunderbolt.png";
import { AUTH_COOKIE_CONFIG } from "../../constants/common";
import PATH from "../../constants/path";
import { useLoginAccount } from "../../hooks/auth.hook";
import { useAuthContext } from "../../hooks/contextConsumer.hook";
import { setCookie } from "../../utils/cookie";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";

interface IFormInput {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();

  const { mutateAsync: loginAccount, isPending } = useLoginAccount();
  const { setIsLoggedIn } = useAuthContext();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>();

  const onSubmit = async (data: IFormInput) => {
    try {
      const resData = {
        email: data.email,
        password: data.password,
      };
      const response = await loginAccount(resData);
      const access = getValue(response, "accessToken");
      setCookie({
        cookieName: AUTH_COOKIE_CONFIG.loggedInCookie,
        value: "true",
        expiresIn: 1,
      });
      setCookie({
        cookieName: AUTH_COOKIE_CONFIG.userAccessToken,
        value: access,
        expiresIn: 1,
      });
      setIsLoggedIn(true);
      showSuccessMessage(getValue(response, "message"));
      navigate(`${PATH.dashboard}`);
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };

  return (
    <>
      <div className="flex lg:flex-row flex-col w-full min-h-screen font-inter">
        {/* Left Section: Login Form */}
        <div
          className={`flex-1 flex flex-col items-center justify-center text-black md:bg-surface`}
          style={{
            backgroundImage: window.innerWidth < 700 ? `url(${pattern})` : "",
          }}
        >
          <p className="md:block pb-4 font-bold text-3xl text-white md:text-black">
            Welcome back
          </p>
          <p className="md:block hidden text-xs">Login with your Credentials</p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="gap-4 grid mx-auto p-8 w-8/12"
          >
            <div>
              <label className="flex items-center bg-[#F0EDFFCC] py-0 pl-2 rounded-md min-h-10 text-sm">
                <FiUser className="mr-2" />
                <input
                  type="text"
                  placeholder="Email"
                  {...register("email", { required: true })}
                  className="bg-transparent focus-visible:bg-transparent m-0 p-2 rounded-md w-full h-full md:h-auto placeholder-text-black text-md placeholder:text-md outline-none"
                />
              </label>
              {errors.email && (
                <p className="text-red-500 text-xs">* Email is required</p>
              )}
            </div>
            <div>
              <label className="flex items-center bg-[#F0EDFFCC] px-2 py-0 rounded-md min-h-10 text-sm">
                <FiLock className="mr-2" />
                <input
                  type="password"
                  placeholder="Password"
                  {...register("password", { required: true })}
                  className="bg-transparent mt-2 p-2 rounded-md w-full h-10 md:h-auto placeholder-text-black text-md placeholder:text-md outline-none"
                />
              </label>
              {errors.password && (
                <p className="text-red-500 text-xs">* Password is required</p>
              )}
            </div>

            <div className="flex justify-start items-center gap-2 text-gray-700 text-sm">
              <Link
                to={`${PATH.resetPassword}`}
                className="text-primary text-sm hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <button
              disabled={isPending}
              type="submit"
              className="bg-primary m-auto mt-4 px-3 p-2 rounded-md w-fit md:w-full text-white"
            >
              {isPending ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>

        {/* Right Section: Additional Content */}
        <div
          style={{
            backgroundImage: `url(${pattern})`,
            backgroundSize: "cover",
          }}
          className="md:flex flex-1 justify-center items-center hidden bg-primary text-white overflow-hidden self-stretch"
        >
          <div className="relative border-surface bg-surface/20 shadow-md shadow-surface/20 backdrop-blur-sm p-8 border rounded-2xl max-w-sm min-h-[70%]">
            <img
              src={image}
              className="right-0 bottom-0 absolute h-full overflow-visible object-cover"
              alt="Image"
            />
            <img
              src={thunder}
              className="bottom-10 -left-5 md:-left-10 absolute bg-surface shadow p-1 md:p-4 rounded-full h-10 md:h-20 hover:animate-wiggle-once overflow-visible aspect-square object-cover"
              alt="Thunderbolt"
            />
            <p className="pr-20 font-bold text-3xl">
              Empowering Your Workforce, Simplifying Your HR
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
