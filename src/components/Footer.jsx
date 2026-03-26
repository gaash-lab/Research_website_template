import '../styles/footer.css';
import { footerContent } from '../constants/footerConstants';

function Footer() {
  const currentYear = new Date().getFullYear();
  const { labName, labLink, copyRightPrefix, maintenancePrefix } = footerContent;

  return (
    <footer className="simple-footer">
      <p>
        Copyright © {currentYear} - {copyRightPrefix}{' '}
        <a
          href={labLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          {labName}
        </a>
      </p>

      <p>
        {maintenancePrefix}{' '}
        <a
          href={labLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          {labName}
        </a>
      </p>
    </footer>
  );
}

export default Footer;
