import { useForm } from 'react-hook-form';
import { z } from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import Header from './Header';

let schema = z.object({
    name: z.string().min(4, "Minimum 4 characters required").max(50, "Name cannot exceed 50 characters"),
    email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
    age: z.coerce.number({ invalid_type_error: "Age must be a number" }).min(18, "You must be at least 18 years old"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character")
});

function Register() {
    let {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            name: "",
            email: "",
            age: "",
            password: ""
        }
    });

    function registerUser(data) {
        console.log(data);
        alert("User Created Successfully");
    }

    return (
        <>
        <Header/>
            <div className="register-container">
                <h1>Register</h1>
                <form className="register-form" onSubmit={handleSubmit(registerUser)}>
                    <label>Enter Name: </label>
                    <input type="text" placeholder="eg. John Doe" {...register("name")} />
                    <p>{errors.name?.message}</p>

                    <label>Enter Email: </label>
                    <input type="email" placeholder="eg. john@example.com" {...register("email")} />
                    <p>{errors.email?.message}</p>

                    <label>Enter Age: </label>
                    <input type="number" placeholder="eg. 22" {...register("age")} />
                    <p>{errors.age?.message}</p>

                    <label>Enter Password: </label>
                    <input type="password" placeholder="eg. Pass@123" {...register("password")} />
                    <p>{errors.password?.message}</p>

                    <button type='submit'>Submit</button>
                </form>
            </div>
        </>
    );
}

export default Register;