import "./Footer.css";

function Footer() {
  return (
    <footer className="footer text-center">
      <p>
        <span className="highlight">
          ©<span className="branding">2027 • PinkGridStudios.</span>
        </span>{" "}
        All rights reserved.
      </p>
      <p>
        This responsive website was curated by{" "}
        <a
          href="https://www.linkedin.com/in/traceymarie88/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Tracey-Marie💗.
        </a>{" "}
        Built with React, JavaScript, HTML, and CSS. <br />
        Hosted live on{" "}
        <a
          href="https://pinkgrid-dictionarywebsite.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Netlify.
        </a>{" "}
        • Open-sourced on{" "}
        <a
          href="https://github.com/TIAMUSE88/dictionary-website"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub.
        </a>
      </p>
    </footer>
  );
}

export default Footer;
