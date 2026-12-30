import React, { useRef, useState } from "react";
import "../pages/styling/contactUs.css";
import { MdMarkEmailRead } from "react-icons/md";
import emailjs from "@emailjs/browser";
import { FaInstagram, FaLinkedin, FaYoutube, FaGithub } from "react-icons/fa6";
function ContactUs({ theme }) {
  const form = useRef();
  const [popup, setPopup] = useState("");

  //  send the email
  const sendEmail = (e) => {
    e.preventDefault();

    const formData = new FormData(form.current);
    const name = formData.get("from_name")?.trim();
    const email = formData.get("from_email")?.trim();
    const message = formData.get("from_message")?.trim();

    if (!name || !email || !message) {
      setPopup("Please fill in all fields before sending.");
      setTimeout(() => setPopup(""), 4000);
      return;
    }
    emailjs
      .send(
        "service_i33qmll",
        "template_lkrn0qc",
        {
          from_name: name,
          from_email: email,
          from_message: message,
          reply_to: email,
          name,
          email,
          message,
        },
        {
          publicKey: "gpb3DQfzi2dDedi57",
        },
      )
      .then(
        () => {
          setPopup("✅ Your message has been sent successfully!");
          setTimeout(() => setPopup(""), 4000); // hide after 4s
          form.current.reset(); // clear form
        },
        (error) => {
          console.error("EmailJS failed to send the contact form:", error);
          setPopup("❌ Failed to send message. Please try again.");
          setTimeout(() => setPopup(""), 4000); // hide after 4s
        },
      );
  };

  return (
    <>
      <div className={`contactus-container ${theme}`}>
        <div className={`contactus-content ${theme}`}>
          <div className={`contactus-left ${theme}`}>
            <h1>
              Get in Touch with <strong>Lisa Emesowum</strong>
            </h1>
            {/*  */}
            <p>I will like to hear from you!</p>
            <p>
              Have an inquiry or a potential project you would like to discuss?
              Get in touch today. Please fill out the form below with your
              details, and I will respond to your request shortly.
            </p>
            {/* email */}
            <div className={`contactus-email ${theme}`}>
              <MdMarkEmailRead className={`contactus-email-icon ${theme}`} />
              <p>
                <a href="mailto:lisaemesowum7@gmail.com">
                  lisaemesowum7@gmail.com
                </a>
              </p>
            </div>
            <div className={`contactus-social ${theme}`}>
              <a
                href="https://www.instagram.com/kinglisa_1?igsh=eGw0ZGFobDV1bTVo&utm_source=qr"
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com/in/lisa-emesowum-a4630835a"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://www.youtube.com/channel/UCKUjYxrOSiJuGgOgo4ODfcQ"
                target="_blank"
                rel="noreferrer"
              >
                <FaYoutube />
              </a>
              <a href="https://github.com/lisaemesowum">
                <FaGithub />
              </a>
            </div>
          </div>
          <div className={`contactus-right ${theme}`}>
            {/* form ==================================== */}
            {popup && <div className="popup-message">{popup}</div>}
            <form ref={form} onSubmit={sendEmail}>
              <label>Name:</label>
              <input
                type="name"
                placeholder="Enter your Name.."
                name="from_name"
                required
              />
              <label>Email:</label>
              <input
                type="email"
                placeholder="Enter your Email.."
                name="from_email"
                required
              />
              <label>Message:</label>
              <textarea
                placeholder="Write your Message to me...."
                name="from_message"
                required
              />
              <button type="submit" value="Send">
                Send
              </button>
            </form>
          </div>
          {/* 000 */}
        </div>
      </div>
    </>
  );
}

export default ContactUs;
