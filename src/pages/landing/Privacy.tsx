import { Link } from "react-router-dom";
import LegalLayout, {
  LegalSection,
  P,
  Sub,
  List,
  DataTable,
} from "@/components/landing/LegalLayout";

const EFFECTIVE_DATE = "25 June 2026";

const sections: LegalSection[] = [
  {
    id: "collect",
    title: "Information We Collect",
    content: (
      <>
        <P>We collect three categories of information.</P>
        <Sub>Information you provide directly</Sub>
        <List
          items={[
            "Full name;",
            "Phone number;",
            "Delivery address;",
            "Email address (if provided);",
            "Account login credentials;",
            "Order details;",
            "Payment confirmation details — we do not store full card data.",
          ]}
        />
        <Sub>Information collected automatically</Sub>
        <List
          items={[
            "Device information (model, operating system);",
            "IP address;",
            "Location data — collected only for delivery assignment and tracking;",
            "App usage data (pages visited, actions taken);",
            "Order history;",
            "Time and duration of app usage.",
          ]}
        />
        <Sub>Information received from third parties</Sub>
        <List
          items={[
            "Order status updates from delivery partners;",
            "Order preparation status from vendors;",
            "Payment confirmation from payment processors.",
          ]}
        />
      </>
    ),
  },
  {
    id: "use",
    title: "How We Use Your Information",
    content: (
      <>
        <P>We use your information to:</P>
        <List
          items={[
            "Process and deliver your orders;",
            "Connect you with the right vendor and delivery partner;",
            "Process payments and handle refunds;",
            "Provide customer support and resolve disputes;",
            "Improve platform performance and user experience;",
            "Prevent fraud and misuse of the Platform;",
            "Comply with applicable Nigerian laws and regulations.",
          ]}
        />
        <P>We do not use your data for purposes unrelated to your use of the Plokitch platform.</P>
      </>
    ),
  },
  {
    id: "share",
    title: "How We Share Your Information",
    content: (
      <>
        <P>
          We share your data only where necessary for platform operations, and never more than is
          required for each purpose.
        </P>
        <DataTable
          columns={["Recipient", "What we share", "Why"]}
          rows={[
            ["Vendors", "Name, order details, delivery instructions", "To prepare your order"],
            [
              "Delivery partners",
              "Name, phone, delivery address, order details",
              "To complete delivery",
            ],
            ["Payment processors", "Payment confirmation details only", "To process transactions"],
            ["Hosting / cloud services", "Encrypted platform data", "To operate the Platform"],
            ["Law enforcement", "As required by law or court order", "Legal compliance only"],
          ]}
        />
      </>
    ),
  },
  {
    id: "no-sell",
    title: "We Do Not Sell Your Data",
    content: (
      <P>
        Plokitch does not sell, rent, or trade your personal information to any third party — ever.
      </P>
    ),
  },
  {
    id: "security",
    title: "Data Storage and Security",
    content: (
      <>
        <P>We apply reasonable technical and organizational measures to protect your data, including:</P>
        <List
          items={[
            "Secure servers and access-control restrictions;",
            "Encryption where applicable;",
            "Monitoring for unauthorized access.",
          ]}
        />
        <P>
          No system is entirely secure. While we take data protection seriously, we cannot guarantee
          absolute security against all threats. Payment details are handled by PCI-compliant
          payment processors; Plokitch never stores your full card information.
        </P>
      </>
    ),
  },
  {
    id: "retention",
    title: "Data Retention",
    content: (
      <P>
        We retain your personal data only for as long as necessary to provide our services, meet
        legal obligations, resolve disputes, and prevent fraud. When data is no longer required for
        these purposes, we delete or anonymize it.
      </P>
    ),
  },
  {
    id: "rights",
    title: "Your Rights",
    content: (
      <>
        <P>In accordance with applicable Nigerian data protection laws, you have the right to:</P>
        <List
          items={[
            "Request access to the personal data we hold about you;",
            "Request correction of inaccurate or incomplete data;",
            "Request deletion of your account and associated data, subject to legal obligations;",
            "Opt out of promotional or marketing communications at any time.",
          ]}
        />
        <P>
          To exercise any of these rights, contact Plokitch through the support channels listed in
          the Contact section below. We will respond within a reasonable time and as required by law.
        </P>
      </>
    ),
  },
  {
    id: "location",
    title: "Location Data",
    content: (
      <P>
        We collect location data only when necessary to assign delivery riders, coordinate
        deliveries, and improve delivery accuracy. Location data is not used for tracking,
        profiling, or any purpose unrelated to fulfilling your order.
      </P>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and Tracking",
    content: (
      <P>
        We may use cookies or similar technologies to keep you logged in, improve your experience,
        and measure platform performance. You may disable cookies through your browser or device
        settings, though some platform features may not function as intended if you do so.
      </P>
    ),
  },
  {
    id: "third-parties",
    title: "Third-Party Services",
    content: (
      <P>
        Plokitch integrates with third-party services including payment gateways, cloud hosting
        providers, and analytics tools. These services operate under their own privacy policies.
        Plokitch is not responsible for the data practices of third-party providers, and we
        encourage you to review their policies where relevant.
      </P>
    ),
  },
  {
    id: "children",
    title: "Children's Privacy",
    content: (
      <P>
        Plokitch is not intended for users under the age of 18. We do not knowingly collect personal
        data from minors. If we become aware that data has been collected from a user under 18, it
        will be deleted promptly.
      </P>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    content: (
      <P>
        We may update this Privacy Policy from time to time to reflect changes in our operations or
        applicable law. Updated versions will be published on the Platform. Continued use of
        Plokitch following publication of a revised policy constitutes acceptance of the updated
        terms.
      </P>
    ),
  },
  {
    id: "contact",
    title: "Contact Us",
    content: (
      <>
        <P>For questions, requests, or concerns about this Privacy Policy or your personal data, contact:</P>
        <List
          items={[
            <>
              Email:{" "}
              <a href="mailto:support@plokitch.app" className="text-[#1B6B72] font-semibold hover:underline">
                support@plokitch.app
              </a>
            </>,
            <>
              Website:{" "}
              <a href="https://www.plokitch.app" className="text-[#1B6B72] font-semibold hover:underline">
                www.plokitch.app
              </a>
            </>,
            "Phone: available through in-app support",
          ]}
        />
        <P>
          By using the Plokitch platform, you acknowledge that you have read and understood this
          Privacy Policy and consent to the collection and use of your information as described
          herein.
        </P>
      </>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      effectiveDate={EFFECTIVE_DATE}
      related={{ label: "Read our Customer Terms of Use", to: "/terms" }}
      intro={
        <>
          This Privacy Policy explains how Plokitch ("we", "our", "us") collects, uses, stores, and
          protects your personal information when you use the Plokitch platform — including its
          website, mobile application, and related services. It should be read alongside the{" "}
          <Link to="/terms" className="text-[#1B6B72] font-semibold hover:underline">
            Plokitch Customer Terms of Use
          </Link>
          , which govern your use of the Platform. By using Plokitch, you agree to this Privacy
          Policy.
        </>
      }
      sections={sections}
    />
  );
}
