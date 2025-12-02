import React from "react";
import Breadcrumb from "@components/global/Breadcrumb";

const Terms = () => {
    const breadObj = {
        home: "/",
        "Terms of Use": "/terms",
    };

    return (
        <div>
            <div className="md:pt-10 md:mb-16">
                <Breadcrumb breadObj={breadObj} />
            </div>

            <div className="container-padding section-block-bottom pt-8 md:pt-0 w-full mx-auto">
                <h1 className="title text-center dark:text-white mb-8">
                    Terms of Use
                </h1>

                <div className="space-y-8 text-[var(--muted)] dark:text-gray-300 leading-relaxed text-sm md:text-base">
                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">1. Introduction</h2>
                        <p>
                            Welcome to Tsecond. By accessing or using our website, products,
                            and services, you agree to comply with and be bound by the
                            following Terms and Conditions. Please read them carefully before
                            using our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">2. Use of Our Website</h2>
                        <p>
                            You agree to use our website only for lawful purposes and in a way
                            that does not infringe upon or restrict the rights of others. You
                            must not engage in any activity that could damage, disable, or
                            impair the functionality or security of the website.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">3. Intellectual Property Rights</h2>
                        <p>
                            All content on this website, including but not limited to text,
                            images, logos, graphics, and design elements, is the property of
                            Tsecond or its licensors and is protected by copyright and
                            trademark laws. Unauthorized use, reproduction, or distribution is
                            strictly prohibited.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">4. User Responsibilities</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Provide accurate and truthful information when required</li>
                            <li>Maintain confidentiality of your account (if applicable)</li>
                            <li>Refrain from misusing or tampering with the website content</li>
                            <li>Comply with all applicable laws and regulations</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">5. Limitation of Liability</h2>
                        <p>
                            Tsecond shall not be held liable for any direct, indirect,
                            incidental, or consequential damages resulting from your use or
                            inability to use the website or any related services. Use of our
                            site is at your own risk.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">6. Third-Party Links</h2>
                        <p>
                            Our website may contain links to external websites that are not
                            operated by Tsecond. We do not have control over their content or
                            privacy policies and are not responsible for any damages resulting
                            from your use of these third-party sites.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">7. Termination</h2>
                        <p>
                            We reserve the right to suspend or terminate your access to our
                            website and services at any time, without prior notice, if we
                            determine that you have violated these Terms or engaged in
                            misconduct.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">8. Changes to These Terms</h2>
                        <p>
                            Tsecond reserves the right to update or modify these Terms and
                            Conditions at any time. Changes will be posted on this page with
                            an updated effective date. Continued use of our website implies
                            acceptance of the modified terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">9. Governing Law</h2>
                        <p>
                            These Terms are governed by and construed in accordance with the
                            laws of USA. Any disputes arising from or related to these Terms
                            shall be subject to the exclusive jurisdiction of the courts of
                            Santa Clara County, California, USA.
                        </p>
                    </section>

                    <section>
                        <h2 className="sub-title text-[var(--foreground)] mb-3">10. Contact Us</h2>
                        <p>
                            If you have any questions about these Terms and Conditions, please
                            contact us at:
                        </p>
                        <p className="mt-2">
                            <strong>Tsecond Inc.</strong>
                            <br />
                            Email:{" "}
                            <a
                                href="mailto:info@Tsecond.ai"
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

export default Terms;
