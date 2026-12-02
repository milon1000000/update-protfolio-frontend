import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FiLoader,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCopy,
  FiCheck,
} from "react-icons/fi";
import { FaWhatsapp, FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { profileInfo } from "../assets/assets";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [send, setSend] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      toast.success(`${label} copied to clipboard!`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.info(`${label}: ${text}`);
    }
  };

  const handleWhatsAppClick = (e) => {
    e.preventDefault();
    let appOpened = false;

    const markOpened = () => {
      appOpened = true;
    };

    window.addEventListener("blur", markOpened, { once: true });
    document.addEventListener("visibilitychange", markOpened, { once: true });

    window.location.href = profileInfo.whatsappAppLink;

    setTimeout(() => {
      window.removeEventListener("blur", markOpened);
      document.removeEventListener("visibilitychange", markOpened);
      if (!appOpened && !document.hidden && document.hasFocus()) {
        window.open(profileInfo.whatsappLink, "_blank", "noopener,noreferrer");
      }
    }, 2000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill in all fields before sending!");
      return;
    }

    setSend(true);

    try {
      const rawApiUrl =
        import.meta.env.VITE_BASE_URL ||
        import.meta.env.VITE_API_URL ||
        "http://localhost:5000";

      const cleanUrl = rawApiUrl.replace(/\/+$/, "");

      const targetUrl = cleanUrl.endsWith("/api/v1")
        ? `${cleanUrl}/user/send-email`
        : `${cleanUrl}/api/v1/user/send-email`;

      const result = await axios.post(targetUrl, formData);

      if (result.data.success) {
        toast.success(result.data.message || "Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        toast.error(result.data.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Contact Form Error:", error);
      const serverMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message;
      toast.error(
        serverMessage ||
          "Unable to connect to the server. Please check your backend!"
      );
    } finally {
      setSend(false);
    }
  };

  const phoneHref = `tel:${profileInfo.phone.replace(/[^\d+]/g, "")}`;

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      viewport={{ once: true, amount: 0.1 }}
      id="contact"
      className="py-24 bg-gray-50/70 text-gray-900"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200/80 rounded-full mb-3">
            Let&apos;s Connect
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Get In <span className="text-blue-600">Touch</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have a project in mind, a job opportunity, or just want to say hello? Reach out directly via email, phone, WhatsApp, or the contact form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            {/* Email Card */}
            <div className="bg-white border border-gray-200/90 rounded-2xl p-5 flex items-center justify-between gap-3 hover:border-blue-300 transition shadow-xs">
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-600 shrink-0">
                  <FiMail className="text-xl" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${profileInfo.email}`}
                    className="text-sm sm:text-base font-semibold text-gray-900 hover:text-blue-600 transition truncate block"
                  >
                    {profileInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profileInfo.email, "Email")}
                title="Copy Email"
                aria-label="Copy Email"
                className="p-2 rounded-lg bg-white border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-300 transition shrink-0 cursor-pointer"
              >
                {copiedField === "Email" ? (
                  <FiCheck className="text-green-600" />
                ) : (
                  <FiCopy />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="bg-white border border-gray-200/90 rounded-2xl p-5 flex items-center justify-between gap-3 hover:border-blue-300 transition shadow-xs">
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-600 shrink-0">
                  <FiPhone className="text-xl" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Phone Number
                  </p>
                  <a
                    href={phoneHref}
                    className="text-sm sm:text-base font-semibold text-gray-900 hover:text-blue-600 transition truncate block"
                  >
                    {profileInfo.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profileInfo.phone, "Phone")}
                title="Copy Phone Number"
                aria-label="Copy Phone Number"
                className="p-2 rounded-lg bg-white border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-300 transition shrink-0 cursor-pointer"
              >
                {copiedField === "Phone" ? (
                  <FiCheck className="text-green-600" />
                ) : (
                  <FiCopy />
                )}
              </button>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-white border border-gray-200/90 rounded-2xl p-5 flex items-center justify-between gap-3 hover:border-green-300 transition shadow-xs">
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-3 rounded-xl bg-green-100 text-green-600 shrink-0">
                  <FaWhatsapp className="text-xl" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    WhatsApp
                  </p>
                  <a
                    href={profileInfo.whatsappLink}
                    onClick={handleWhatsAppClick}
                    className="text-sm sm:text-base font-semibold text-gray-900 hover:text-green-600 transition truncate block"
                  >
                    {profileInfo.whatsapp}
                  </a>
                </div>
              </div>
              <a
                href={profileInfo.whatsappLink}
                onClick={handleWhatsAppClick}
                className="px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-semibold transition shrink-0"
              >
                Chat
              </a>
            </div>

            {/* Location + Socials Card */}
            <div className="bg-white border border-gray-200/90 rounded-2xl p-5 space-y-4 shadow-xs">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-600 shrink-0">
                  <FiMapPin className="text-xl" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Location
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-gray-900">
                    {profileInfo.location}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200/80 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Social Profiles
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={profileInfo.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-300 transition"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href={profileInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-300 transition"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href={profileInfo.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="p-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-300 transition"
                  >
                    <FaFacebook />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-3 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-xl shadow-gray-200/50">
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              Send a Direct Message
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              I typically respond within 24 hours.
            </p>

            <form className="space-y-5 relative" onSubmit={handleSubmit}>
              <div>
                <label className="block text-gray-800 mb-2 text-sm font-medium">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full bg-white text-gray-900 rounded-xl px-4 py-3 border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition placeholder:text-gray-400 shadow-2xs"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-gray-800 mb-2 text-sm font-medium">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full bg-white text-gray-900 rounded-xl px-4 py-3 border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition placeholder:text-gray-400 shadow-2xs"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-gray-800 mb-2 text-sm font-medium">
                  Your Message
                </label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full bg-white text-gray-900 rounded-xl px-4 py-3 border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition placeholder:text-gray-400 shadow-2xs"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-600/25 transition flex items-center justify-center cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={send}
              >
                {send ? (
                  <FiLoader className="animate-spin text-xl" />
                ) : (
                  "Send Message"
                )}
              </motion.button>
            </form>
          </div>
        </div>

        <ToastContainer
          theme="light"
          position={
            typeof window !== "undefined" && window.innerWidth < 640
              ? "top-center"
              : "top-right"
          }
          autoClose={3000}
          style={{ zIndex: 9999 }}
        />
      </div>
    </motion.section>
  );
}

export default Contact;
