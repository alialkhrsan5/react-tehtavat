import useForm from '../hooks/formHooks';
import { useUserContext } from '../hooks/contextHooks';

const LoginForm = () => {
  const { handleLogin } = useUserContext();
  const initValues = {
    username: '',
    password: '',
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(doLogin, initValues);


  function doLogin() {
    handleLogin(inputs);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-gray-800 p-6 rounded-lg shadow-md w-full max-w-sm">
      <h2 className="text-2xl font-bold text-white mb-2">Login</h2>

      <div className="flex flex-col">
        <label className="text-white mb-1 font-semibold" htmlFor="loginuser">Username</label>
        <input
          className="p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          name="username"
          type="text"
          id="loginuser"
          onChange={handleInputChange}
        />
      </div>

      <div className="flex flex-col">
        <label className="text-white mb-1 font-semibold" htmlFor="loginpassword">Password</label>
        <input
          className="p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          name="password"
          type="password"
          id="loginpassword"
          onChange={handleInputChange}
        />
      </div>

      <button
        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
        type="submit"
      >
        Login
      </button>
    </form>
  );
};

export default LoginForm;
