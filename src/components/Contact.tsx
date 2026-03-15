import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { SITE, SOCIAL } from "../constants/site";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href={`mailto:${SITE.email}`} data-cursor="disable">
                {SITE.email}
              </a>
            </p>
            <h4>Education</h4>
            <p>MBA in Information Technology</p>
            <h4>Certifications</h4>
            <p>
              IBM Fullstack MERN Certification
              <br />
              React JS Certification
              <br />
              AWS Certified Cloud Practitioner (CLF-C02)
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>{SITE.ownerName}</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()} {SITE.ownerName}. All
              rights reserved.
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
