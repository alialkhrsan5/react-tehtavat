import useForm from '../hooks/formHooks';
import { useAuthentication } from '../hooks/apiHooks';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const { postLogin } = useAuthentication();
  const navigate = useNavigate();

  const initValues = {
    username: '',
    password: '',
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(doLogin, initValues);

  async function doLogin() {
    console.log('Lomake lähetetty! Syötetyt tiedot:', inputs);
    try {
      const userData = await postLogin(inputs);
      console.log('Palvelimen vastaus kirjautumiseen:', userData);

      if (userData && userData.token) {
        localStorage.setItem('token', userData.token);

        navigate('/');
      }
    } catch (error) {
      console.error('Kirjautuminen epäonnistui:', error.message);
    }
  }

  return (
    <>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="loginuser">Username</label>
          <input
            name="username"
            type="text"
            id="loginuser"
            onChange={handleInputChange}
            autoComplete="username"
          />
        </div>
        <div>
          <label htmlFor="loginpassword">Password</label>
          <input
            name="password"
            type="password"
            id="loginpassword"
            onChange={handleInputChange}
            autoComplete="current-password"
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default LoginForm;
