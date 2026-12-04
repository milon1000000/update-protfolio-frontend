import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";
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
      className="relative py-24 bg-[#f4f4f5] dark:bg-[#181818] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.06] overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-[520px] h-[360px] rounded-full blur-[130px] opacity-15 dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(232, 106, 23, 0.5), transparent 70%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#c24e12] dark:text-orange-300 bg-orange-500/10 dark:bg-white/[0.05] border border-orange-500/20 dark:border-white/10 rounded-full mb-3">
            Let&apos;s Connect
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-neutral-950 dark:text-white">
            Get In <span className="text-[#e86a17]">Touch</span>
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Have a project in mind, a job opportunity, or just want to say hello? Reach out directly via email, phone, WhatsApp, or the contact form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            {/* Email Card */}
            <div className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-5 flex items-center justify-between gap-3 hover:border-[#e86a17]/50 shadow-xs transition">
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-3 rounded-xl bg-[#e86a17]/15 border border-[#e86a17]/25 text-[#e86a17] shrink-0">
                  <FiMail className="text-xl" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${profileInfo.email}`}
                    className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-white hover:text-[#e86a17] transition truncate block"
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
                className="p-2 rounded-lg bg-neutral-100 dark:bg-white/[0.05] border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:border-[#e86a17]/50 transition shrink-0 cursor-pointer"
              >
                {copiedField === "Email" ? (
                  <FiCheck className="text-emerald-500 dark:text-emerald-400" />
                ) : (
                  <FiCopy />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-5 flex items-center justify-between gap-3 hover:border-[#e86a17]/50 shadow-xs transition">
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-3 rounded-xl bg-[#e86a17]/15 border border-[#e86a17]/25 text-[#e86a17] shrink-0">
                  <FiPhone className="text-xl" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Phone Number
                  </p>
                  <a
                    href={phoneHref}
                    className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-white hover:text-[#e86a17] transition truncate block"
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
                className="p-2 rounded-lg bg-neutral-100 dark:bg-white/[0.05] border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:border-[#e86a17]/50 transition shrink-0 cursor-pointer"
              >
                {copiedField === "Phone" ? (
                  <FiCheck className="text-emerald-500 dark:text-emerald-400" />
                ) : (
                  <FiCopy />
                )}
              </button>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-5 flex items-center justify-between gap-3 hover:border-emerald-500/50 shadow-xs transition">
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 shrink-0">
                  <FaWhatsapp className="text-xl" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    WhatsApp
                  </p>
                  <a
                    href={profileInfo.whatsappLink}
                    onClick={handleWhatsAppClick}
                    className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-300 transition truncate block"
                  >
                    {profileInfo.whatsapp}
                  </a>
                </div>
              </div>
              <a
                href={profileInfo.whatsappLink}
                onClick={handleWhatsAppClick}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-[#141414] text-xs font-bold transition shrink-0"
              >
                Chat
              </a>
            </div>

            {/* Location + Socials Card */}
            <div className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-5 space-y-4 shadow-xs">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-[#e86a17]/15 border border-[#e86a17]/25 text-[#e86a17] shrink-0">
                  <FiMapPin className="text-xl" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Location
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-white">
                    {profileInfo.location}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-200 dark:border-white/[0.08] flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Social Profiles
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={profileInfo.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2 rounded-lg bg-neutral-100 dark:bg-white/[0.05] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:text-[#e86a17] dark:hover:text-white hover:border-[#e86a17]/50 transition"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href={profileInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 rounded-lg bg-neutral-100 dark:bg-white/[0.05] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:text-[#e86a17] dark:hover:text-white hover:border-[#e86a17]/50 transition"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href={profileInfo.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="p-2 rounded-lg bg-neutral-100 dark:bg-white/[0.05] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:text-[#e86a17] dark:hover:text-white hover:border-[#e86a17]/50 transition"
                  >
                    <FaFacebook />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-3 bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-lg dark:shadow-2xl">
            <h3 className="text-xl font-bold text-neutral-950 dark:text-white mb-1">
              Send a Direct Message
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
              I typically respond within 24 hours.
            </p>

            <form className="space-y-5 relative" onSubmit={handleSubmit}>
              <div>
                <label className="block text-neutral-800 dark:text-neutral-200 mb-2 text-sm font-medium">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full bg-neutral-100 dark:bg-[#292929] text-neutral-950 dark:text-white rounded-xl px-4 py-3 border border-neutral-300 dark:border-white/10 focus:border-[#e86a17] focus:ring-2 focus:ring-[#e86a17]/20 outline-none transition placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-neutral-800 dark:text-neutral-200 mb-2 text-sm font-medium">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full bg-neutral-100 dark:bg-[#292929] text-neutral-950 dark:text-white rounded-xl px-4 py-3 border border-neutral-300 dark:border-white/10 focus:border-[#e86a17] focus:ring-2 focus:ring-[#e86a17]/20 outline-none transition placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-neutral-800 dark:text-neutral-200 mb-2 text-sm font-medium">
                  Your Message
                </label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full bg-neutral-100 dark:bg-[#292929] text-neutral-950 dark:text-white rounded-xl px-4 py-3 border border-neutral-300 dark:border-white/10 focus:border-[#e86a17] focus:ring-2 focus:ring-[#e86a17]/20 outline-none transition placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                className="w-full bg-[#141414] hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-[#141414] font-semibold py-3.5 rounded-xl shadow-md dark:shadow-[0_0_25px_rgba(255,255,255,0.12)] transition flex items-center justify-center cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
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
      </div>
    </motion.section>
  );
}

export default Contact;
