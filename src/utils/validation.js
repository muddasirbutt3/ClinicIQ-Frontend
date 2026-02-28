export const validate = () => {
  const newErrors = {};

  if (!form.email) newErrors.email = "Email is required";
  else if (!/^\S+@\S+\.\S+$/.test(form.email))
    newErrors.email = "Invalid email";

  if (!form.password) newErrors.password = "Password is required";

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};
