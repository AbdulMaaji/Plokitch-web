import { Link } from "react-router-dom";
import LegalLayout, {
  LegalSection,
  P,
  Sub,
  List,
  Steps,
} from "@/components/landing/LegalLayout";

const EFFECTIVE_DATE = "25 June 2026";

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About Plokitch",
    content: (
      <>
        <P>
          Plokitch is a technology platform that connects customers with independent food vendors
          and independent delivery partners. We facilitate food discovery, ordering, payment
          processing, and delivery coordination.
        </P>
        <P>
          Plokitch does not prepare, manufacture, package, or sell food products. We are not a
          restaurant, food producer, or delivery company. Vendors and delivery partners on the
          Platform are independent third parties, not employees or agents of Plokitch.
        </P>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility",
    content: (
      <>
        <P>To create an account and use Plokitch, you must:</P>
        <List
          items={[
            "Be at least 18 years old, or use the Platform under the supervision of a parent or legal guardian;",
            "Provide accurate, current, and complete registration information;",
            "Maintain a valid phone number and contact details throughout your use of the Platform.",
          ]}
        />
        <P>
          Plokitch reserves the right to refuse, suspend, or withdraw access from any user who
          provides false or misleading information, or who does not meet these eligibility
          requirements.
        </P>
      </>
    ),
  },
  {
    id: "account",
    title: "Your Account",
    content: (
      <>
        <P>You are responsible for:</P>
        <List
          items={[
            "Maintaining the confidentiality of your account;",
            "Protecting your password and login credentials;",
            "All activities conducted through your account.",
          ]}
        />
        <P>
          You agree to notify Plokitch immediately if you suspect unauthorized access to your
          account. Provided you have complied with these Terms, Plokitch shall not be liable for
          losses arising from the unauthorized use of your account.
        </P>
      </>
    ),
  },
  {
    id: "ordering",
    title: "Ordering Process",
    content: (
      <>
        <P>When you place an order:</P>
        <Steps
          items={[
            "Your order is submitted to the selected vendor.",
            "The vendor may accept or reject the order.",
            "Once accepted, preparation begins.",
            "A delivery partner may be assigned where delivery is requested.",
            "The order is delivered to the address you provided.",
          ]}
        />
        <P>
          An order is not confirmed until it has been accepted by the vendor. Plokitch reserves the
          right to cancel or reject orders where necessary, including where a vendor is unavailable,
          where payment cannot be verified, or where the order appears fraudulent or unlawful.
        </P>
      </>
    ),
  },
  {
    id: "pricing",
    title: "Pricing and Payments",
    content: (
      <>
        <P>All applicable charges are displayed before you confirm payment, including:</P>
        <List
          items={[
            "Product prices",
            "Delivery fees",
            "Service fees",
            "Applicable taxes",
            "Any other disclosed charges",
          ]}
        />
        <P>
          By placing an order, you authorize Plokitch and its payment service providers to charge
          your selected payment method for the total amount shown. Payments are processed securely
          by third-party payment providers (such as Paystack); Plokitch does not store your full
          card details.
        </P>
        <P>
          Plokitch may update its fees and pricing structures from time to time. Updated pricing
          applies only to orders placed after the change takes effect.
        </P>
      </>
    ),
  },
  {
    id: "delivery-responsibilities",
    title: "Customer Delivery Responsibilities",
    content: (
      <>
        <P>You are responsible for:</P>
        <List
          items={[
            "Providing accurate and complete delivery information;",
            "Providing a reachable phone number;",
            "Being available to receive your order;",
            "Providing any necessary delivery instructions.",
          ]}
        />
        <P>
          If incorrect information results in a failed delivery, delay, or additional cost, you may
          be responsible for bearing those costs.
        </P>
      </>
    ),
  },
  {
    id: "failed-delivery",
    title: "Failed Delivery Policy",
    content: (
      <>
        <P>A delivery may be deemed unsuccessful where:</P>
        <List
          items={[
            "The customer cannot be reached;",
            "The customer is unavailable at the delivery location;",
            "The customer refuses to accept the order;",
            "The customer provided an incorrect or incomplete address.",
          ]}
        />
        <P>Where delivery fails due to customer actions or omissions:</P>
        <List
          items={[
            "Delivery fees may not be refunded;",
            "Food costs may not be refunded;",
            "A new delivery request may require additional payment.",
          ]}
        />
      </>
    ),
  },
  {
    id: "cancellation",
    title: "Order Cancellation",
    content: (
      <>
        <Sub>Before vendor acceptance</Sub>
        <P>Orders may be cancelled without charge.</P>
        <Sub>After vendor acceptance</Sub>
        <P>
          You may be charged for food already prepared, or for preparation that has already
          commenced.
        </P>
        <Sub>After a delivery partner is assigned</Sub>
        <P>You may be charged the applicable delivery costs.</P>
        <Sub>After food preparation</Sub>
        <P>You may not be entitled to a refund.</P>
        <P>
          Any cancellation charges will be communicated through the Platform where applicable.
        </P>
      </>
    ),
  },
  {
    id: "refunds",
    title: "Refund Policy",
    content: (
      <>
        <P>Refunds may be granted in situations including:</P>
        <List
          items={[
            "An order is not delivered;",
            "An incorrect order is delivered;",
            "There are significant missing items;",
            "A duplicate payment is made;",
            "A technical payment error occurs;",
            "A vendor is unable to fulfil the order.",
          ]}
        />
        <P>Refunds may be denied where:</P>
        <List
          items={[
            "The customer provided incorrect information;",
            "The customer was unavailable at delivery;",
            "The customer changed their mind after preparation began;",
            "The complaint cannot be substantiated with reasonable evidence.",
          ]}
        />
        <P>
          Refund decisions are made by Plokitch following a review of the circumstances. Approved
          refunds are returned to your original payment method within the timeframe set by the
          relevant payment provider.
        </P>
      </>
    ),
  },
  {
    id: "food-quality",
    title: "Food Quality and Vendor Responsibilities",
    content: (
      <>
        <P>Vendors are solely responsible for:</P>
        <List
          items={[
            "Food quality and food safety;",
            "Ingredients, allergens, and food preparation;",
            "Packaging, menu descriptions, and product availability.",
          ]}
        />
        <P>
          Plokitch does not prepare food and does not guarantee the quality, safety, suitability, or
          legality of products supplied by vendors. If you have specific allergies or dietary
          requirements, you should confirm them directly with the vendor before ordering.
          Food-related complaints may be investigated and referred to the responsible vendor.
        </P>
      </>
    ),
  },
  {
    id: "delivery-partners",
    title: "Delivery Partner Responsibilities",
    content: (
      <>
        <P>Delivery partners are independently responsible for:</P>
        <List
          items={[
            "Collection, transportation, and safe handling of orders;",
            "Timely delivery;",
            "Compliance with traffic and safety laws.",
          ]}
        />
        <P>
          Plokitch does not guarantee delivery times and shall not be liable for delays caused by
          circumstances beyond its reasonable control.
        </P>
      </>
    ),
  },
  {
    id: "issues",
    title: "Lost, Damaged, or Incomplete Orders",
    content: (
      <>
        <P>
          You must report any issue with an order within twenty-four (24) hours of delivery.
        </P>
        <P>
          Where an order is reported as damaged, missing, incomplete, or incorrect, Plokitch may
          request photographs, delivery details, order information, or other supporting evidence.
          Failure to provide reasonable evidence may affect your eligibility for compensation or a
          refund.
        </P>
      </>
    ),
  },
  {
    id: "disputes",
    title: "Incident and Dispute Review",
    content: (
      <P>
        Where a dispute arises, Plokitch may conduct an internal review using vendor records,
        delivery records, GPS logs, photographs, customer communications, and rider statements.
        Following the review, responsibility may be assigned to the vendor, the delivery partner,
        the customer, or multiple parties. Plokitch's decision will be based on the available
        evidence and applied fairly to all parties involved.
      </P>
    ),
  },
  {
    id: "conduct",
    title: "Customer Conduct",
    content: (
      <>
        <P>You agree that you will not:</P>
        <List
          items={[
            "Use abusive language toward, or harass, vendors or delivery partners;",
            "Submit fraudulent claims or use stolen payment methods;",
            "Interfere with or disrupt Platform operations;",
            "Place fake orders or engage in any unlawful activity.",
          ]}
        />
        <P>
          Violation of these Terms may result in suspension or permanent removal from the Platform.
        </P>
      </>
    ),
  },
  {
    id: "prohibited",
    title: "Prohibited Items",
    content: (
      <P>
        You may not use Plokitch to purchase, request delivery of, or facilitate the delivery of
        illegal drugs, weapons, explosives, counterfeit goods, stolen property, dangerous chemicals,
        or any item prohibited by Nigerian law. Plokitch reserves the right to refuse or cancel such
        orders immediately and to report unlawful activity to the relevant authorities.
      </P>
    ),
  },
  {
    id: "promotions",
    title: "Promotions and Discounts",
    content: (
      <>
        <P>Promotional offers:</P>
        <List
          items={[
            "Are subject to specific conditions;",
            "May have expiration dates;",
            "May be limited to certain users;",
            "May be withdrawn or modified at any time.",
          ]}
        />
        <P>Promotional credits and discounts are not redeemable for cash unless required by law.</P>
      </>
    ),
  },
  {
    id: "relationship",
    title: "Independent Relationship",
    content: (
      <P>
        Vendors and delivery partners operate as independent businesses. Nothing in these Terms
        creates an employment, agency, partnership, or joint-venture relationship between Plokitch
        and any vendor, delivery partner, or customer. Plokitch's role is limited to providing the
        technology that connects these parties and coordinates orders and payments.
      </P>
    ),
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    content: (
      <>
        <P>
          To the maximum extent permitted by law, Plokitch acts solely as a technology platform
          connecting customers, vendors, and delivery partners. Plokitch shall not be liable for:
        </P>
        <List
          items={[
            "Food quality, safety, or preparation issues;",
            "Vendor actions or omissions;",
            "Delivery partner actions or omissions;",
            "Delays caused by weather, traffic, strikes, accidents, or other force majeure events;",
            "Indirect, incidental, consequential, or special damages.",
          ]}
        />
        <P>
          Where Plokitch is found liable despite the above, its total liability for any claim shall
          not exceed the total value of the specific order giving rise to the claim. Nothing in these
          Terms excludes or limits liability where such exclusion is prohibited under applicable law.
        </P>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnification",
    content: (
      <P>
        You agree to indemnify and hold harmless Plokitch, its officers, employees, and partners
        from any claims, losses, liabilities, or expenses arising from your misuse of the Platform,
        your breach of these Terms, your violation of any law, or your infringement of the rights of
        any vendor, delivery partner, or other third party.
      </P>
    ),
  },
  {
    id: "force-majeure",
    title: "Force Majeure",
    content: (
      <P>
        Plokitch shall not be responsible for any failure or delay in performance caused by events
        beyond its reasonable control, including but not limited to acts of God, severe weather,
        power or internet outages, civil unrest, strikes, government actions, or failures of
        third-party providers.
      </P>
    ),
  },
  {
    id: "suspension",
    title: "Account Suspension and Termination",
    content: (
      <P>
        Plokitch may suspend or terminate any account where it reasonably believes that fraud has
        occurred, these Terms have been violated, illegal activity has taken place, or Platform
        security has been compromised. Suspension may occur without prior notice where necessary to
        protect the Platform or its users.
      </P>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    content: (
      <P>
        Your use of Plokitch is also governed by the{" "}
        <Link to="/privacy" className="text-[#1B6B72] font-semibold hover:underline">
          Plokitch Privacy Policy
        </Link>
        . By using the Platform, you consent to the collection, use, and processing of your personal
        data in accordance with the Privacy Policy and applicable Nigerian data protection laws.
      </P>
    ),
  },
  {
    id: "electronic",
    title: "Electronic Communications",
    content: (
      <P>
        By using the Platform, you consent to receiving communications from Plokitch electronically,
        including through the app, email, SMS, or other messaging channels. These communications may
        include order updates, service notices, and information required by law. You may opt out of
        promotional messages at any time without affecting essential service communications.
      </P>
    ),
  },
  {
    id: "general",
    title: "General Provisions",
    content: (
      <>
        <Sub>Severability</Sub>
        <P>
          If any provision of these Terms is found to be invalid or unenforceable, the remaining
          provisions shall continue in full force and effect.
        </P>
        <Sub>Entire agreement</Sub>
        <P>
          These Terms, together with the Privacy Policy, constitute the entire agreement between you
          and Plokitch regarding your use of the Platform.
        </P>
        <Sub>Assignment</Sub>
        <P>
          You may not transfer or assign your rights under these Terms. Plokitch may assign its
          rights and obligations to an affiliate or successor.
        </P>
        <Sub>No waiver</Sub>
        <P>
          Plokitch's failure to enforce any provision shall not be deemed a waiver of its right to do
          so later.
        </P>
      </>
    ),
  },
  {
    id: "modifications",
    title: "Modifications to These Terms",
    content: (
      <P>
        Plokitch reserves the right to amend these Terms at any time. Updated versions will be
        published on the Platform. Continued use of the Platform following publication of revised
        Terms constitutes acceptance of the updated Terms.
      </P>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law and Disputes",
    content: (
      <P>
        These Terms shall be governed by and construed in accordance with the laws of the Federal
        Republic of Nigeria. Any dispute arising out of or relating to these Terms shall first be
        submitted to Plokitch for internal resolution. Where resolution cannot be achieved, the
        dispute shall be submitted to the competent courts of Nigeria.
      </P>
    ),
  },
  {
    id: "contact",
    title: "Contact Information",
    content: (
      <>
        <P>For support, complaints, or inquiries, you may contact:</P>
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
          By creating an account, placing an order, or using the Platform, you acknowledge that you
          have read, understood, and agree to be bound by these Customer Terms of Use.
        </P>
      </>
    ),
  },
];

export default function Terms() {
  return (
    <LegalLayout
      title="Customer Terms of Use"
      effectiveDate={EFFECTIVE_DATE}
      related={{ label: "Read our Privacy Policy", to: "/privacy" }}
      intro={
        <>
          These Customer Terms of Use ("Terms") govern your access to and use of the Plokitch
          platform, including its website, mobile application, and related services (collectively,
          the "Platform"). By creating an account, accessing the Platform, or placing an order
          through Plokitch, you agree to be bound by these Terms. Please read them carefully.
        </>
      }
      sections={sections}
    />
  );
}
