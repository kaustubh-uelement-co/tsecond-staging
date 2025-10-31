import React from "react";
import Breadcrumb from "../@components/global/Breadcrumb";

const Privacy = () => {
    const breadObj = {
        home: "/",
        "Privacy Policy": "/privacy",
    };

    return (
        <div>
            <div className="pt-10 mb-16">
                <Breadcrumb breadObj={breadObj} />
            </div>

            <div className="container-padding pb-10 md:pb-16 3xl:pb-20 w-full mx-auto">
                <h1 className="title text-center dark:text-white mb-8">
                    Privacy Policy
                </h1>

                <div className="space-y-8 text-[var(--muted)] leading-relaxed text-sm md:text-base">
                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">
                            1. Introduction
                        </h2>
                        <p>
                            Welcome to Tsecond. This Privacy Policy explains how we collect,
                            use, and protect your information when you visit our website or
                            interact with our products and services. By using our site, you
                            agree to the terms described in this policy.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">
                            2. Information We Collect
                        </h2>
                        <p>
                            We may collect personal information such as your name, email
                            address, phone number, company name, and any details submitted
                            through contact forms or service requests. We also collect
                            non-personal data such as browser type, device information, and
                            IP address for analytics and security purposes.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">
                            3. How We Use Your Information
                        </h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>To respond to inquiries and provide requested services</li>
                            <li>To improve website functionality and user experience</li>
                            <li>To send relevant updates, offers, or communications</li>
                            <li>To ensure data security and prevent fraudulent activity</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">
                            4. Data Protection
                        </h2>
                        <p>
                            We implement industry-standard security measures to protect your
                            personal information. However, please note that no method of
                            transmission over the Internet or electronic storage is completely
                            secure.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">
                            5. Cookies
                        </h2>
                        <p>
                            Our website may use cookies to enhance your browsing experience.
                            You can modify your browser settings to refuse cookies, but some
                            features of the website may not function properly.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">
                            6. Third-Party Links
                        </h2>
                        <p>
                            Our site may contain links to third-party websites. We are not
                            responsible for the privacy practices or content of these
                            websites. Please review their respective policies for more
                            information.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">
                            7. Your Rights
                        </h2>
                        <p>
                            You have the right to access, update, or request deletion of your
                            personal data. To exercise these rights, please contact us at{" "}
                            <a
                                href="mailto:info@tsecond.ai"
                                className="text-blue-500 underline hover:text-blue-400"
                            >
                                info@tsecond.ai
                            </a>
                            .
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">
                            8. Updates to This Policy
                        </h2>
                        <p>
                            We may update this Privacy Policy periodically. The latest version
                            will always be available on this page, and the effective date will
                            be updated accordingly.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">
                            9. Contact Us
                        </h2>
                        <p>
                            If you have any questions about this Privacy Policy or our data
                            handling practices, please contact us at:
                        </p>
                        <p className="mt-2">
                            <strong>Tsecond Inc.</strong>
                            <br />
                            Email:{" "}
                            <a
                                href="mailto:info@tsecond.ai"
                                className="text-blue-500 underline hover:text-blue-400"
                            >
                                info@tsecond.ai
                            </a>
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
