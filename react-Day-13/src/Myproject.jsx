import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
    const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
});
const [errors, setErrors] = useState({});
const [isSubmitted, setIsSubmitted] = useState(false);

function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};

    if (formData.fullName === "") {
    newErrors.fullName = "Full name is required";
}

if (formData.email === "" || !formData.email.includes("@")) {
    newErrors.email = "Please enter a valid email";
}

if (formData.password.length < 8) {
    newErrors.password = "Password must be at least 8 characters";
}

if (formData.password !== formData.confirmPassword || formData.confirmPassword==="") {
    newErrors.confirmPassword = "Passwords do not match or the Confirm Password field is empty";
}

setErrors(newErrors);

if (Object.keys(newErrors).length === 0) {
    setIsSubmitted(true);
} else {
    setIsSubmitted(false);
}

}


return(
  <>
  <form onSubmit={handleSubmit}>
<input
    type="text"
    placeholder="Full Name"
    value={formData.fullName}
    onChange={(event) => {
        setFormData({
            ...formData,
            fullName: event.target.value
        });
    }}
/>
        {errors.fullName && <p>{errors.fullName}</p>}

<input
    type="email"
    placeholder="Email"
    value={formData.email}
    onChange={(event) => {
        setFormData({
            ...formData,
            email: event.target.value
        });
    }}
/>
{errors.email && <p>{errors.email}</p>}

<input
    type="password"
    placeholder="Password"
    value={formData.password}
    onChange={(event) => {
        setFormData({
            ...formData,
            password: event.target.value
        });
    }}
/>
{errors.password && <p>{errors.password}</p>}

<input
    type="password"
    placeholder="confirmPassword"
    value={formData.confirmPassword}
    onChange={(event) => {
        setFormData({
            ...formData,
            confirmPassword: event.target.value
        });
    }}

/>
{errors.confirmPassword && <p>{errors.confirmPassword}</p>}

<button type="submit">Register</button>



</form>
    {isSubmitted && <p>Registration successful!</p>}

<section>
    <h2>Registration Preview</h2>
    <p>Full Name: {formData.fullName}</p>
<p>Email: {formData.email}</p>
</section>

</>

)
}

export default App
