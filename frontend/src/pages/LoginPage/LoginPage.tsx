import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuth } from "../../Context/useAuth";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

type LoginFormsInputs = { userName: string; password: string };
const validation = Yup.object().shape({
  userName: Yup.string().required("Username is required"),
  password: Yup.string().required("Password is required"),
});

const LoginPage = () => {
  const { loginUser } = useAuth();
  const { register, handleSubmit, formState: { errors } } =
    useForm<LoginFormsInputs>({ resolver: yupResolver(validation) });
  return (
    <main className="account-page">
      <section className="account-card panel">
        <span className="eyebrow">YOUR ACCOUNT</span>
        <h1 className="page-heading">Log in</h1>
        <p className="muted">Access your research workspace and portfolio.</p>
        <form className="account-form" onSubmit={handleSubmit((form) => loginUser(form.userName, form.password))}>
          <div>
            <label htmlFor="username">Username</label>
            <input id="username" autoComplete="username" placeholder="Username" {...register("userName")} />
            {errors.userName && <p className="field-error">{errors.userName.message}</p>}
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="current-password" placeholder="Password" {...register("password")} />
            {errors.password && <p className="field-error">{errors.password.message}</p>}
          </div>
          <button className="primary-action" type="submit">Log in</button>
        </form>
        <p className="account-footer">New to Finshark? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  );
};
export default LoginPage;
