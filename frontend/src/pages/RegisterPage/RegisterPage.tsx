import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuth } from "../../Context/useAuth";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

type RegisterFormsInputs = { email: string; userName: string; password: string };
const validation = Yup.object().shape({
  email: Yup.string().required("Email is required"),
  userName: Yup.string().required("Username is required"),
  password: Yup.string().required("Password is required"),
});

const RegisterPage = () => {
  const { registerUser } = useAuth();
  const { register, handleSubmit, formState: { errors } } =
    useForm<RegisterFormsInputs>({ resolver: yupResolver(validation) });
  return (
    <main className="account-page">
      <section className="account-card panel">
        <span className="eyebrow">YOUR ACCOUNT</span>
        <h1 className="page-heading">Create an account</h1>
        <p className="muted">Set up your Finshark research workspace.</p>
        <form className="account-form" onSubmit={handleSubmit((form) => registerUser(form.email, form.userName, form.password))}>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" placeholder="Email" {...register("email")} />
            {errors.email && <p className="field-error">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="username">Username</label>
            <input id="username" autoComplete="username" placeholder="Username" {...register("userName")} />
            {errors.userName && <p className="field-error">{errors.userName.message}</p>}
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="new-password" placeholder="Password" {...register("password")} />
            {errors.password && <p className="field-error">{errors.password.message}</p>}
          </div>
          <button className="primary-action" type="submit">Sign up</button>
        </form>
        <p className="account-footer">Already have an account? <Link to="/login">Log in</Link></p>
      </section>
    </main>
  );
};
export default RegisterPage;
