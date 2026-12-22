// @flow strict
import { personalData } from '@/utils/data/personal-data';
import Link from 'next/link';
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { FaFacebook, FaStackOverflow } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import ContactForm from './contact-form';

function ContactSection() {
  // Keep the portfolio accessible when a hosting environment has not been configured.
  // Do not expose the form without its CAPTCHA verification and email settings.
  const useNewCaptcha = Boolean(process.env.RECAPTCHA_SITE_KEY || process.env.RECAPTCHA_SECRET_KEY);
  const siteKey = useNewCaptcha ? process.env.RECAPTCHA_SITE_KEY : process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const secretKey = useNewCaptcha ? process.env.RECAPTCHA_SECRET_KEY : process.env.NEXT_PUBLIC_RECAPTCHA_SECRET_KEY;
  const portfolioEmailConfig = {
    serviceId: process.env.NEXT_PUBLIC_PORTFOLIO_EMAILJS_SERVICE_ID,
    templateId: process.env.NEXT_PUBLIC_PORTFOLIO_EMAILJS_TEMPLATE_ID,
    publicKey: process.env.NEXT_PUBLIC_PORTFOLIO_EMAILJS_PUBLIC_KEY,
  };
  const legacyEmailConfig = {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
  };
  // Keep credentials from the same EmailJS account together.
  const emailConfig = Object.values(portfolioEmailConfig).some(Boolean)
    ? portfolioEmailConfig
    : legacyEmailConfig;
  const isContactFormConfigured = Boolean(
    siteKey && secretKey && Object.values(emailConfig).every(Boolean)
  );

  return (
    <div id="contact" className="my-12 lg:my-16 relative mt-24 text-white">
      <div className="hidden lg:flex flex-col items-center absolute top-24 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
          CONTACT
        </span>
        <span className="h-36 w-[2px] bg-[#1a1443]"></span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {isContactFormConfigured ? (
          <ContactForm siteKey={siteKey} emailConfig={emailConfig} />
        ) : (
          <div className="max-w-3xl text-white rounded-lg border border-[#464c6a] p-3 lg:p-5">
            <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">Contact with me</p>
            <p className="text-sm text-[#d3d8e8]">
              For work opportunities or questions, please contact me directly by email.
            </p>
            <a
              className="inline-block mt-6 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 py-2.5 text-center text-xs font-medium uppercase tracking-wider text-white"
              href={`mailto:${personalData.email}`}
            >
              Send Email
            </a>
          </div>
        )}

        <div className="lg:w-3/4 ">
          <div className="flex flex-col gap-5 lg:gap-9">
            <p className="text-sm md:text-xl flex items-center gap-3">
              <MdAlternateEmail
                className="bg-[#8b98a5] p-2 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={36}
              />
              <span>{personalData.email}</span>
            </p>
            <p className="text-sm md:text-xl flex items-center gap-3">
              <IoMdCall
                className="bg-[#8b98a5] p-2 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={36}
              />
              <span>
                {personalData.phone}
              </span>
            </p>
            <p className="text-sm md:text-xl flex items-center gap-3">
              <CiLocationOn
                className="bg-[#8b98a5] p-2 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={36}
              />
              <span>
                {personalData.address}
              </span>
            </p>
          </div>
          <div className="mt-8 lg:mt-16 flex items-center gap-5 lg:gap-10">
            <Link target="_blank" href={personalData.github}>
              <IoLogoGithub
                className="bg-[#8b98a5] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
            <Link target="_blank" href={personalData.linkedIn}>
              <BiLogoLinkedin
                className="bg-[#8b98a5] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
            <Link target="_blank" href={personalData.twitter}>
              <FaXTwitter
                className="bg-[#8b98a5] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
            <Link target="_blank" href={personalData.stackOverflow}>
              <FaStackOverflow
                className="bg-[#8b98a5] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
            <Link target="_blank" href={personalData.facebook}>
              <FaFacebook
                className="bg-[#8b98a5] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;