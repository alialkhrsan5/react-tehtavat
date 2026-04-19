import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  // Funktio, joka vaihtaa tilaa napin painalluksesta
  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <>
      {/* Jos isLogin on true, näytä LoginForm. Muuten näytä RegisterForm */}
      {isLogin ? <LoginForm /> : <RegisterForm />}

      <br />

      {/* Nappi, joka vaihtaa tilaa */}
      <button onClick={toggleForm} style={{ marginTop: '20px', padding: '10px' }}>
        {isLogin ? 'Ei vielä tunnusta? Rekisteröidy tästä' : 'Onko sinulla jo tunnus? Kirjaudu sisään'}
      </button>
    </>
  );
};

export default Login;
