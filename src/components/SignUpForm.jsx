export default function SignUpForm() {
  return (
    <div>
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email" />
      <select>
        <option>Student</option>
        <option>Employer</option>
        <option>Placement Officer</option>
      </select>
      <input type="password" placeholder="Confirm your password" />
      <button>Sign Up</button>
    </div>
  );
}