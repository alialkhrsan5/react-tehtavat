import useForm from '../hooks/formHooks';
import { useUser } from '../hooks/apiHooks';

const RegisterForm = () => {
  const { postUser } = useUser();
  const initValues = {
    username: '',
    password: '',
    email: '',
    full_name: '',
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(doRegister, initValues);

  async function doRegister() {
    console.log('doRegister', inputs);
    try {
      const userData = await postUser(inputs);
      console.log('Käyttäjä luotu:', userData);
      alert('Käyttäjä luotu onnistuneesti! Voit nyt kirjautua sisään.');
    } catch (error) {
      console.error('Rekisteröintivirhe:', error.message);
      alert('Rekisteröinti epäonnistui. Kokeile toista käyttäjänimeä.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-gray-800 p-6 rounded-lg shadow-md w-full max-w-sm">
      <h2 className="text-2xl font-bold text-white mb-2">Register</h2>

      <div className="flex flex-col">
        <label className="text-white mb-1 font-semibold" htmlFor="reguser">Username</label>
        <input
          className="p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          name="username"
          type="text"
          id="reguser"
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="flex flex-col">
        <label className="text-white mb-1 font-semibold" htmlFor="regpassword">Password</label>
        <input
          className="p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          name="password"
          type="password"
          id="regpassword"
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="flex flex-col">
        <label className="text-white mb-1 font-semibold" htmlFor="regemail">Email</label>
        <input
          className="p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          name="email"
          type="email"
          id="regemail"
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="flex flex-col">
        <label className="text-white mb-1 font-semibold" htmlFor="regfullname">Full Name</label>
        <input
          className="p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          name="full_name"
          type="text"
          id="regfullname"
          onChange={handleInputChange}
        />
      </div>

      <button
        className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors"
        type="submit"
      >
        Register
      </button>
    </form>
  );
};

export default RegisterForm;
