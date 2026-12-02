import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Header from './Header';

let schema = z.object({
    email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character")
});

function Login() {
    let {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            email: "",
            password: ""
        }
    });

    function loginUser(data) {
        console.log(data);
        alert("Login Successful");
    }

    return (
        <>
        <Header/>
            <div className="login-container">
                <h1>Login</h1>
                <form className="login-form" onSubmit={handleSubmit(loginUser)}>
                    <label>Enter Email: </label>
                    <input type="email" placeholder="eg. john@example.com" {...register("email")} />
                    <p>{errors.email?.message}</p>

                    <label>Enter Password: </label>
                    <input type="password" placeholder="eg. Pass@123" {...register("password")} />
                    <p>{errors.password?.message}</p>

                    <button type='submit'>Submit</button>
                </form>
            </div>
        </>
    );
}

export default Login;