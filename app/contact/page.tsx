'use client';

import { useForm } from 'react-hook-form';

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    alert("Message submitted successfully ✅");
    reset();
  };

  return (
    <div className="mt-10 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Contact Me</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          placeholder="Your Name"
          {...register('name', { required: true })}
          className="form-input"
        />
        {errors.name && <p className="text-red-500 text-sm">Name is required.</p>}

        <input
          placeholder="Your Email"
          type="email"
          {...register('email', { required: true })}
          className="form-input"
        />
        {errors.email && <p className="text-red-500 text-sm">Email is required.</p>}

        <textarea
          placeholder="Your Message"
          {...register('message', { required: true })}
          className="form-input h-32"
        />
        {errors.message && <p className="text-red-500 text-sm">Message is required.</p>}

        <button
          type="submit"
          className="btn"
        >
          Send
        </button>

        {isSubmitSuccessful && (
          <p className="text-green-600 mt-2">Thanks! I’ll get back to you soon.</p>
        )}
      </form>
    </div>
  );
}
