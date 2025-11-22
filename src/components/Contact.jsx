import { HiOutlineEnvelope, HiOutlinePhone, HiOutlineMapPin } from "react-icons/hi2";
import emailjs from "@emailjs/browser";
import { useRef } from "react";

export default function Contact() {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_hc3maxt",     // ✔ Ton Service ID
        "template_5wjap1u",    // ✔ Ton Template ID
        formRef.current,
        "lN8yoNUZq33bWCGmE"    // ✔ Ta Public Key
      )
      .then(
        () => alert("Message envoyé avec succès !"),
        () => alert("Erreur lors de l'envoi. Réessayez.")
      );
  };

  return (
    <section id="contact">
      <div className="container contact-wrap">
        
        {/* ------------------ LEFT INFOS ------------------ */}
        <div>
          <h2 className="title-2" style={{ marginBottom: 12 }}>
            Contact Me
          </h2>

          <p className="p-muted" style={{ marginTop: -4, marginBottom: 18 }}>
           Let’s discuss your project.
          </p>

          <div className="info-item">
            <div className="info-icon">
              <HiOutlineEnvelope />
            </div>
            <div>
              <div style={{ fontWeight: 600 }}>Email</div>
              <div className="p-muted">abirboukhris7@gmail.com</div>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <HiOutlinePhone />
            </div>
            <div>
              <div style={{ fontWeight: 600 }}>Phone</div>
              <div className="p-muted">+216 58 838810</div>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <HiOutlineMapPin />
            </div>
            <div>
              <div style={{ fontWeight: 600 }}>Location</div>
              <div className="p-muted">Monastir, Tunisia</div>
            </div>
          </div>
        </div>

        {/* ------------------ FORM ------------------ */}
        <form ref={formRef} className="card" onSubmit={sendEmail}>
          <div className="card-body">
            
            <label>Abir Boukhris</label>
            <input
              className="input"
              name="from_name"
              placeholder="Your name"
              required
            />

            <div style={{ height: 10 }} />

            <label>Email</label>
            <input
              className="input"
              type="email"
              name="from_email"
              placeholder="abirboukhris7@gmail.com"
              required
            />

            <div style={{ height: 10 }} />

            <label>Message</label>
            <textarea
              className="textarea"
              name="message"
              placeholder="Hello!"
              required
            ></textarea>

            <div style={{ height: 16 }} />

            <button
              className="btn btn-primary"
              type="submit"
              style={{ width: "100%", fontSize: 18 }}
            >
              Send Message
            </button>

          </div>
        </form>
      </div>
    </section>
  );
}
