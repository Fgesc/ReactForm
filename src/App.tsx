import Input from './components/Input';
import './App.css';

const App = () => {
  return (
    <>
      <form className='formData' action="#" method='post'>
          <Input
            labelText="Имя пользователя"
            id="user_name"
            type="text"
            placeholder="Введите ваше имя"
            className="fieldName"
          />
          <Input
            labelText="Email"
            id="user_email"
            type="text"
            placeholder="Введите email"
            className="fieldEmail"
          />
          <Input
            labelText="Пароль"
            id="user_password"
            type="text"
            placeholder="Введите ваш пароль"
            className="fieldPassword"
          />
        </form>
    </>
  );
};

export default App;
