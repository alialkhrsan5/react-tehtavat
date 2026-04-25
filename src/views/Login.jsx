import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

const Login = () => {
  const [toggle, setToggle] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center mt-10">

      {toggle ? <LoginForm /> : <RegisterForm />}

      <button
        className="mt-6 text-blue-400 hover:text-blue-300 font-medium underline"
        onClick={() => setToggle(!toggle)}
      >
        {toggle ? 'Ei vielä tunnusta? Rekisteröidy tästä' : 'Onko sinulla jo tunnus? Kirjaudu sisään'}
      </button>

    </div>
  );
};

export default Login;
