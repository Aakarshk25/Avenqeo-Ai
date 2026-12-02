import React from 'react'

const POLICY_PAGES = {
  privacy: {
    title: 'Privacy Policy',
    lead: 'Your privacy matters to us.',
    sections: [
      {
        heading: 'About this policy',
        paragraphs: [
          'At Avenqeo AI, we understand that businesses trust us with information that matters to their operations and customers. We are committed to handling personal information responsibly, transparently and only for legitimate business purposes.',
          'This Privacy Policy explains how we collect, use, store and protect information when you visit our website, use our products or communicate with us.',
        ],
      },
      {
        heading: 'Information We Collect',
        paragraphs: ['Depending on how you interact with Avenqeo AI, we may collect:'],
        items: [
          'Contact information: Name, business email address, phone number and company name.',
          'Account information: Login credentials, account preferences and subscription details.',
          'Business information: Information you provide when configuring our AI products, workflows and integrations.',
          'Usage information: Product interactions, technical logs, device information and diagnostic information.',
          'Communication information: Enquiries, support requests, feedback and correspondence.',
        ],
        afterList: ['We aim to collect only information reasonably necessary to provide and improve our products and services.'],
      },
      {
        heading: 'How We Use Your Information',
        paragraphs: ['We may use collected information to:'],
        items: [
          'Create and manage customer accounts.',
          'Provide access to our AI-powered products.',
          'Configure and operate authorised workflows.',
          'Respond to enquiries and support requests.',
          'Process subscriptions and payments.',
          'Improve product performance, reliability and user experience.',
          'Maintain platform security and prevent misuse.',
          'Communicate important product, service and policy updates.',
          'Meet applicable legal and regulatory obligations.',
        ],
      },
      {
        heading: 'AI Processing and Third-Party Providers',
        paragraphs: [
          'Some Avenqeo AI features may use third-party artificial intelligence models, cloud infrastructure, communication services and software integrations.',
          'Where required to provide a requested feature, relevant information may be processed by these providers under applicable contractual and privacy arrangements.',
          'We aim to use only the information necessary for the relevant task. The providers and integrations used may vary depending on the product and configuration.',
        ],
      },
      {
        heading: 'Information Sharing',
        paragraphs: ['We do not sell personal information as a business model.', 'We may share relevant information with:'],
        items: [
          'Technology and cloud infrastructure providers.',
          'AI model and API providers.',
          'Payment processing partners.',
          'Software integration partners selected to deliver requested functionality.',
          'Professional advisers and authorities where legally required.',
        ],
        afterList: ['We expect relevant service providers to handle information in accordance with applicable contractual and legal obligations.'],
      },
      {
        heading: 'Data Retention',
        paragraphs: [
          'We retain information only for as long as reasonably necessary for the purposes described in this policy, including providing services, maintaining records, resolving disputes and meeting legal obligations.',
          'Retention periods may vary depending on the information and the nature of the service.',
        ],
      },
      {
        heading: 'Your Privacy Rights',
        paragraphs: [
          'Subject to applicable law, you may have rights to request access to, correction of or deletion of your personal information, withdraw consent where processing relies on consent, and raise concerns about how your information is handled.',
          'To submit a privacy request, contact:',
          'Privacy enquiries: [Insert privacy email address]',
        ],
      },
      {
        heading: 'Policy Updates',
        paragraphs: [
          'We may update this Privacy Policy as our products, operations or legal obligations evolve. The latest version will be published on our website with its updated date.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    lead: 'Clear terms. Responsible technology.',
    sections: [
      {
        heading: 'About these terms',
        paragraphs: [
          "These Terms of Service govern your access to and use of Avenqeo AI's website, products and related services.",
          'By accessing or using our services, you agree to these terms. If you are using our services on behalf of an organisation, you confirm that you are authorised to accept these terms for that organisation.',
        ],
      },
      {
        heading: 'Our Products and Services',
        paragraphs: ['Avenqeo AI develops AI-powered products designed to support business functions, including:'],
        items: ['Customer Support AI', 'Marketing AI', 'Operations AI', 'Community AI'],
        afterList: [
          'Product features, availability, integrations and subscription plans may vary. Specific functionality will be described in the relevant product documentation or subscription agreement.',
        ],
      },
      {
        heading: 'Account Responsibilities',
        paragraphs: ['You agree to:'],
        items: [
          'Provide accurate registration and business information.',
          'Maintain the confidentiality of your account credentials.',
          'Restrict access to authorised users.',
          'Notify us promptly of suspected unauthorised account access.',
          'Ensure that your use of our products complies with applicable laws.',
        ],
        afterList: ['You are responsible for activities carried out through your account.'],
      },
      {
        heading: 'Acceptable Use',
        paragraphs: ['You must not use Avenqeo AI to:'],
        items: [
          'Conduct unlawful, fraudulent or deceptive activities.',
          'Send unsolicited communications or engage in spam.',
          "Violate another person's privacy or intellectual property rights.",
          'Distribute malicious software or attempt to compromise platform security.',
          'Circumvent product safeguards or access restrictions.',
          'Use AI-generated outputs for unlawful or harmful purposes.',
        ],
        afterList: ['We reserve the right to restrict or suspend access where we reasonably believe these terms have been violated.'],
      },
      {
        heading: 'AI-Generated Outputs',
        paragraphs: [
          'Our products may generate text, recommendations, responses, summaries, content and other outputs using artificial intelligence.',
          'AI-generated outputs may occasionally be inaccurate, incomplete, outdated or unsuitable for a particular situation.',
          'Customers are responsible for reviewing outputs before relying on them, publishing them or using them to make business decisions.',
          'Avenqeo AI does not guarantee that AI-generated outputs will always be accurate, error-free or produce a particular business result.',
        ],
      },
      {
        heading: 'Subscriptions and Payments',
        paragraphs: [
          'Certain products may be offered through paid subscription plans.',
          'Pricing, billing frequency, plan features, usage limits and applicable taxes will be communicated before purchase.',
          'Unless otherwise stated in the relevant plan, subscriptions may renew automatically according to the selected billing period. Customers are responsible for managing cancellations before the next renewal date.',
        ],
      },
      {
        heading: 'Intellectual Property',
        paragraphs: [
          'Avenqeo AI retains ownership of its platform, software, branding, documentation, proprietary technology and associated intellectual property, except where otherwise agreed in writing.',
          'Customers retain ownership of the business content and information they provide, subject to the rights necessary for us to deliver the requested services.',
          'Any licence or use of third-party software remains subject to the relevant third-party terms.',
        ],
      },
      {
        heading: 'Service Availability',
        paragraphs: [
          'We aim to maintain reliable access to our products. However, uninterrupted availability cannot be guaranteed.',
          'Services may occasionally be affected by maintenance, technical issues, third-party provider outages, network failures or circumstances beyond our reasonable control.',
        ],
      },
      {
        heading: 'Suspension and Termination',
        paragraphs: [
          'We may suspend or terminate access where required for security, legal compliance, non-payment, misuse or a material breach of these terms.',
          'Customers may discontinue their subscriptions in accordance with the applicable subscription and cancellation terms.',
        ],
      },
      {
        heading: 'Limitation of Liability',
        paragraphs: [
          'To the extent permitted by applicable law, Avenqeo AI will not be liable for indirect, incidental, special or consequential losses, including loss of anticipated profits, business opportunities or data.',
          'Nothing in these terms excludes liability that cannot legally be excluded or limited.',
        ],
      },
      {
        heading: 'Governing Law',
        paragraphs: [
          "These terms are governed by the laws of India, subject to applicable legal requirements. Any jurisdiction or dispute-resolution provisions must be finalised in accordance with the registered entity's location and legal advice.",
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions about these terms, contact:', '[Insert legal or support email address]'],
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    lead: 'A better experience, with transparency.',
    sections: [
      {
        heading: 'About cookies',
        paragraphs: [
          'Avenqeo AI may use cookies and similar technologies to support website functionality, understand website performance and improve the visitor experience.',
        ],
      },
      {
        heading: 'What Are Cookies?',
        paragraphs: [
          'Cookies are small text files stored on your device when you visit a website. They help websites remember preferences and understand how visitors interact with their pages.',
        ],
      },
      {
        heading: 'Types of Cookies We May Use',
        subsections: [
          {
            heading: 'Essential Cookies',
            paragraphs: ['These support necessary website functions, security and navigation.'],
          },
          {
            heading: 'Preference Cookies',
            paragraphs: ['These remember selected preferences and settings to improve your experience.'],
          },
          {
            heading: 'Analytics Cookies',
            paragraphs: ['These help us understand website traffic, visitor behaviour and website performance.'],
          },
          {
            heading: 'Marketing Cookies',
            paragraphs: ['If implemented, these may help measure marketing effectiveness and deliver relevant promotional content.'],
          },
        ],
      },
      {
        heading: 'Managing Cookies',
        paragraphs: [
          'You may be able to manage or disable cookies through your browser settings or our cookie preference tool, where available.',
          'Disabling certain cookies may affect website functionality.',
        ],
      },
      {
        heading: 'Third-Party Cookies',
        paragraphs: [
          "Some third-party tools integrated into our website may place their own cookies. Their use is governed by the respective providers' privacy policies.",
        ],
      },
      {
        heading: 'Updates',
        paragraphs: ['We may update this policy when our website technologies or cookie practices change.'],
      },
    ],
  },
  security: {
    title: 'Data Privacy & Security',
    lead: 'Your business information deserves responsible protection.',
    sections: [
      {
        heading: 'Our Approach',
        paragraphs: [
          'At Avenqeo AI, privacy and security are important considerations in how we design and operate our AI-powered products.',
          'Our approach focuses on responsible data handling, controlled access, transparency and appropriate safeguards.',
        ],
      },
      {
        heading: 'Data Protection Principles',
        paragraphs: ['Our intended data protection approach is based on:'],
        items: [
          'Data minimisation: Collecting information relevant to the service being provided.',
          'Purpose limitation: Using information for defined and legitimate purposes.',
          'Access control: Limiting information access to authorised personnel and systems.',
          'Transparency: Explaining how information is processed and when third-party providers are involved.',
          'Retention management: Retaining information only as reasonably necessary.',
          'Responsible processing: Considering privacy and security when designing workflows.',
        ],
      },
      {
        heading: 'Third-Party AI Providers',
        paragraphs: [
          'Depending on the product and configuration, Avenqeo AI may use AI models and services provided by third parties.',
          'These may include providers such as OpenAI, Anthropic, Google, xAI and other compatible technology providers.',
          'The actual providers used will depend on the product, technical architecture and customer configuration.',
          'Information sent to these providers may be processed under their applicable terms and data-processing arrangements. Customers should review the relevant provider policies where applicable.',
        ],
      },
      {
        heading: 'Data Security Measures',
        paragraphs: ['Depending on the product and infrastructure, appropriate safeguards may include:'],
        items: [
          'Secure authentication and access management.',
          'Encryption in transit and, where implemented, at rest.',
          'Controlled access to business information.',
          'Secure infrastructure and configuration practices.',
          'Monitoring and investigation of security-related incidents.',
          'Backup and recovery procedures, where available.',
        ],
        afterList: [
          'The specific controls implemented may vary by product and hosting environment. We will not claim certifications or security standards that we have not independently obtained.',
        ],
      },
      {
        heading: 'Customer Responsibilities',
        paragraphs: ['Customers are responsible for:'],
        items: [
          'Ensuring they have the necessary permissions to provide data to our products.',
          'Obtaining appropriate consent where required.',
          'Configuring integrations responsibly.',
          'Protecting account credentials.',
          'Avoiding the submission of unnecessary sensitive or confidential information.',
          'Reviewing AI-generated outputs before taking consequential actions.',
        ],
      },
      {
        heading: 'Security Concerns',
        paragraphs: [
          'If you identify a potential vulnerability, suspected data exposure or security incident involving Avenqeo AI, please contact:',
          'Security enquiries: [Insert security email address]',
          'Please include sufficient details for our team to investigate. Do not publicly disclose sensitive vulnerability details before coordinating with us.',
        ],
      },
      {
        heading: 'Our Commitment',
        paragraphs: [
          'We aim to continuously improve our privacy and security practices as our technology, infrastructure and regulatory responsibilities evolve.',
        ],
      },
    ],
  },
  refunds: {
    title: 'Refund & Cancellation Policy',
    lead: 'Transparent subscriptions. Fair billing practices.',
    sections: [
      {
        heading: 'About this policy',
        paragraphs: [
          'This Refund & Cancellation Policy explains how subscription cancellations, refund requests and billing concerns are handled by Avenqeo AI.',
          'It applies to paid Avenqeo AI products and subscriptions unless a separate written agreement states otherwise.',
        ],
      },
      {
        heading: 'Subscription Billing',
        paragraphs: [
          'Our products may be offered through monthly, annual or other subscription plans.',
          'The applicable price, billing period, usage limits and plan features will be communicated before a customer completes a purchase.',
          'Customers should review their selected plan and billing details before confirming payment.',
        ],
      },
      {
        heading: 'Subscription Cancellation',
        paragraphs: ['Customers may request cancellation of their subscription through the available account settings or by contacting our support team.', 'Unless otherwise stated in the relevant plan:'],
        items: [
          'Cancellation prevents future subscription renewals.',
          'Access may continue until the end of the already-paid subscription period.',
          'Cancelling a subscription does not automatically generate a refund for the unused portion of the current billing period.',
          'Customers should submit cancellation requests before the next renewal date to avoid the next scheduled charge.',
        ],
        afterList: ['The effective cancellation date will be communicated to the customer.'],
      },
      {
        heading: 'Refund Eligibility',
        paragraphs: ['Refund requests may be considered in circumstances including:'],
        ordered: true,
        items: [
          'Duplicate payments: Where the same subscription charge has been processed more than once.',
          'Incorrect billing: Where a customer has been charged an incorrect amount due to a verified billing error.',
          'Unauthorised transactions: Where a payment is reasonably suspected to have been made without the account holder’s authorisation, subject to verification.',
          'Technical service issues: Where a substantial service failure attributable to Avenqeo AI prevents access to a paid service for a meaningful period and the issue cannot reasonably be resolved.',
          'Other legally required circumstances: Where a refund is required under applicable law.',
        ],
        afterList: ['Each request will be assessed based on the circumstances, relevant transaction records and applicable legal requirements.'],
      },
      {
        heading: 'Non-Refundable Circumstances',
        paragraphs: ['Except where required by law or approved by Avenqeo AI, refunds may not be available for:'],
        items: [
          'Partial use of an active subscription.',
          'Change of mind after purchasing a subscription.',
          'Failure to use the service during the subscription period.',
          'Incorrect plan selection where the purchased service was made available as described.',
          'Usage of paid credits, add-ons or services already consumed.',
          'Issues caused by customer-managed integrations, third-party services or configurations outside Avenqeo AI’s reasonable control.',
        ],
      },
      {
        heading: 'How to Request a Refund',
        paragraphs: [
          'To request a refund, email:',
          'Refund support: [Insert support email address]',
          'Please include:',
        ],
        items: [
          'Registered account email address.',
          'Transaction or invoice reference.',
          'Subscription plan.',
          'Date of payment.',
          'Reason for the refund request.',
          'Relevant supporting information, where available.',
        ],
      },
      {
        heading: 'Refund Review and Processing',
        paragraphs: [
          'We aim to acknowledge refund requests within two business days.',
          'We will review the request and communicate the decision and any next steps.',
          "Approved refunds will be processed through the original payment method wherever possible. The time taken for the amount to appear in the customer's account may depend on the payment provider or bank.",
        ],
      },
      {
        heading: 'Changes to Subscriptions',
        paragraphs: [
          'If subscription pricing, features or billing arrangements change, customers will be informed as appropriate before the changes take effect.',
        ],
      },
      {
        heading: 'Statutory Rights',
        paragraphs: [
          'Nothing in this policy is intended to exclude or restrict any rights or remedies that customers may have under applicable law.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For refund and cancellation enquiries:', '[Insert support email address]'],
      },
    ],
  },
  contact: {
    title: 'Legal Contact & Grievance Information',
    lead: 'For legal notices, privacy concerns, complaints or other formal communications:',
    sections: [
      {
        heading: 'Contact details',
        paragraphs: [
          'Brand: Avenqeo AI',
          'Legal entity: [Full registered legal name]',
          'Registered office: [Full registered address]',
          'General enquiries: [Email address]',
          'Privacy enquiries: [Email address]',
          'Security enquiries: [Email address]',
          'Refund support: [Email address]',
          'Grievance contact: [Name and designation, where applicable]',
          'Grievance email: [Email address]',
        ],
      },
      {
        heading: 'Complaints',
        paragraphs: [
          'We aim to acknowledge complaints promptly and handle them through an appropriate review process. Applicable statutory grievance timelines will be followed.',
        ],
      },
    ],
  },
}

function PolicySection({ section }) {
  const List = section.ordered ? 'ol' : 'ul'

  return (
    <section className="legal-policy-section">
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.items && (
        <List>
          {section.items.map((item) => <li key={item}>{item}</li>)}
        </List>
      )}
      {section.afterList?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.subsections?.map((subsection) => (
        <section className="legal-policy-subsection" key={subsection.heading}>
          <h3>{subsection.heading}</h3>
          {subsection.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
    </section>
  )
}

export default function LegalPolicy({ type }) {
  const policy = POLICY_PAGES[type]

  return (
    <section className="content-page">
      <div className="container content-page-inner legal-draft">
        <span className="section-label">LEGAL &amp; TRUST</span>
        <h1>{policy.title}</h1>
        <p className="content-page-lead">{policy.lead}</p>
        <p className="legal-draft-notice">Draft — requires legal review before publication</p>

        <div className="legal-policy-meta">
          <p><strong>Effective date:</strong> [Insert publication date]</p>
          <p><strong>Last updated:</strong> [Insert date]</p>
        </div>

        <section className="legal-policy-company">
          <h2>Important company information</h2>
          <p>
            Avenqeo AI is a brand operated by [Insert full registered legal entity name], with its registered office at [Insert registered address, including country]. References to “Avenqeo AI”, “we”, “our” and “us” in these policies mean that legal entity.
          </p>
        </section>

        <div className="content-page-copy legal-policy-copy">
          {policy.sections.map((section) => <PolicySection key={section.heading} section={section} />)}
        </div>

        <p className="legal-policy-signoff">Avenqeo AI <span>Built for what comes after next.</span></p>
      </div>
    </section>
  )
}
