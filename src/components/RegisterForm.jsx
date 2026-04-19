import useForm from '../hooks/formHooks';
import { useUser } from '../hooks/apiHooks';

const RegisterForm = () => {
  const { postUser } = useUser();

  const initValues = {
    username: '',
    password: '',
    email: '',
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(doRegister, initValues);

  async function doRegister() {
    console.log('Rekisteröinti lähetetty! Tiedot:', inputs);
    try {
      const result = await postUser(inputs);
      console.log('Palvelimen vastaus rekisteröintiin:', result);
      if (result) {
        alert('Rekisteröinti onnistui! Voit nyt kirjautua sisään.');
      }
    } catch (error) {
      console.error('Rekisteröinti epäonnistui:', error.message);
    }
  }

  return (
    <>
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="regusername">Username</label>
          <input
            name="username"
            type="text"
            id="regusername"
            onChange={handleInputChange}
            autoComplete="username"
          />
        </div>
        <div>
          <label htmlFor="regpassword">Password</label>
          <input
            name="password"
            type="password"
            id="regpassword"
            onChange={handleInputChange}
            autoComplete="new-password"
          />
        </div>
        <div>
          <label htmlFor="regemail">Email</label>
          <input
            name="email"
            type="email"
            id="regemail"
            onChange={handleInputChange}
            autoComplete="email"
          />
        </div>
        <button type="submit">Register</button>
      </form>
    </>
  );
};

export default RegisterForm;
