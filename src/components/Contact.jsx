import React, { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    if (loading) return; 
    setLoading(true);

    try {
      await axios.post("https://getform.io/f/avrmzrqa", data);
      toast.success("Your message has been sent");
      reset(); // clear form after success
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div name="Contact" className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16">
      <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
      <span>Please fill out the form below to contact me</span>
      <div className="flex flex-col items-center justify-center mt-5">
        <form onSubmit={handleSubmit(onSubmit)} className="bg-slate-200 w-96 py-8 px-6 rounded-xl">
          <h1 className="text-xl font-semibold mb-4">Send Your Message</h1>

          <div className="flex flex-col mb-4">
            <label className="block text-gray-700">Full Name</label>
            <input
              {...register("name", { required: true })}
              className="shadow rounded-lg border py-2 px-3 text-gray-700 focus:outline-none"
              type="text"
              placeholder="Enter your full name"
            />
            {errors.name && <span className="text-red-500 text-sm">This field is required</span>}
          </div>

          <div className="flex flex-col mb-4">
            <label className="block text-gray-700">Email Address</label>
            <input
              {...register("email", { required: true })}
              className="shadow rounded-lg border py-2 px-3 text-gray-700 focus:outline-none"
              type="email"
              placeholder="Enter your email address"
            />
            {errors.email && <span className="text-red-500 text-sm">This field is required</span>}
          </div>

          <div className="flex flex-col mb-4">
            <label className="block text-gray-700">Message</label>
            <textarea
              {...register("message", { required: true })}
              className="shadow rounded-lg border py-2 px-3 text-gray-700 focus:outline-none"
              placeholder="Type your message here"
            />
            {errors.message && <span className="text-red-500 text-sm">This field is required</span>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`rounded-xl px-3 py-2 text-white ${loading ? "bg-gray-500" : "bg-black hover:bg-slate-700"} duration-300`}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
