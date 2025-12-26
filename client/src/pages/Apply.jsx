import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { submitApplication } from "../services/api";

export default function Apply() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phoneCode: "+91",
    phoneNumber: "",
    background: "",
    commitment: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!form.phoneCode) {
      newErrors.phoneNumber = "Country code is required.";
    }

    if (!form.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required.";
    } else if (!/^\d{6,15}$/.test(form.phoneNumber)) {
      newErrors.phoneNumber = "Enter a valid phone number.";
    }

    if (form.background.trim().length < 20) {
      newErrors.background =
        "Tell us briefly about your background (minimum 20 characters).";
    }

    if (form.commitment.trim().length < 30) {
      newErrors.commitment =
        "Explain clearly why you want MERNIUM (minimum 30 characters).";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    try {
      setSubmitting(true);
      await submitApplication(form);

      toast.success(
        "Application submitted successfully. If shortlisted, you will be contacted."
      );

      setForm({
        name: "",
        email: "",
        phoneCode: "+91",
        phoneNumber: "",
        background: "",
        commitment: "",
      });
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#0B0B0F] text-[#EDEDED]">
      <div className="max-w-3xl mx-auto px-6 py-24">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-[#D9468F]"
        >
          Apply to MERNIUM
        </motion.h1>

        <p className="mt-6 text-[#D4D4D8] leading-relaxed">
          This is not a casual enrollment.
          <br />
          MERNIUM is for women ready to work daily, face discomfort,
          and train until interview-ready.
        </p>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 space-y-8"
        >
          {/* Name */}
          <div>
            <label className="block mb-2 text-sm text-[#A1A1AA]">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-[#111118] border border-[#1F1F27] focus:outline-none focus:border-[#D9468F]"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-[#F97316]">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm text-[#A1A1AA]">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-[#111118] border border-[#1F1F27] focus:outline-none focus:border-[#D9468F]"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-[#F97316]">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-2 text-sm text-[#A1A1AA]">
              Phone Number
            </label>

            <div className="flex gap-3">
              <select
                name="phoneCode"
                value={form.phoneCode}
                onChange={handleChange}
                className="px-3 py-3 rounded-md bg-[#111118] border border-[#1F1F27] focus:outline-none focus:border-[#D9468F]"
              >
                <option value="+91">+91 (India)</option>
                <option value="+1">+1 (USA)</option>
                <option value="+44">+44 (UK)</option>
                <option value="+61">+61 (Australia)</option>
                <option value="+971">+971 (UAE)</option>
                <option value="+49">+49 (Germany)</option>
              </select>

              <input
                type="tel"
                name="phoneNumber"
                value={form.phoneNumber}
                onChange={handleChange}
                placeholder="Phone number"
                className="flex-1 px-4 py-3 rounded-md bg-[#111118] border border-[#1F1F27] focus:outline-none focus:border-[#D9468F]"
              />
            </div>

            {errors.phoneNumber && (
              <p className="mt-1 text-sm text-[#F97316]">
                {errors.phoneNumber}
              </p>
            )}
          </div>

          {/* Background */}
          <div>
            <label className="block mb-2 text-sm text-[#A1A1AA]">
              Your Background
            </label>
            <textarea
              name="background"
              rows="4"
              value={form.background}
              onChange={handleChange}
              placeholder="Education, career status, or where you are right now"
              className="w-full px-4 py-3 rounded-md bg-[#111118] border border-[#1F1F27] focus:outline-none focus:border-[#D9468F]"
            />
            {errors.background && (
              <p className="mt-1 text-sm text-[#F97316]">
                {errors.background}
              </p>
            )}
          </div>

          {/* Commitment */}
          <div>
            <label className="block mb-2 text-sm text-[#A1A1AA]">
              Why do you want MERNIUM?
            </label>
            <textarea
              name="commitment"
              rows="5"
              value={form.commitment}
              onChange={handleChange}
              placeholder="Your intent, seriousness, and readiness"
              className="w-full px-4 py-3 rounded-md bg-[#111118] border border-[#1F1F27] focus:outline-none focus:border-[#D9468F]"
            />
            {errors.commitment && (
              <p className="mt-1 text-sm text-[#F97316]">
                {errors.commitment}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-md bg-[#D9468F] hover:bg-[#C13C7E] transition font-medium text-black disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Application"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
