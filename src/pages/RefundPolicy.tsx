import FooterSection from "../components/FooterSection";
import Header from "../components/Header";

export default function RefundPolicy () {

    return (
        <div className="refund-policy-page bg-gray-50 min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 container mx-auto px-4 py-10">
                <section className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
                    <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
                        Refund Policy – ResumeBot.co.in
                    </h1>
                    <p className="mb-6 text-gray-700">
                        At ResumeBot.co.in, we strive to deliver high-quality AI-powered resume optimization services. Since our products are digital and personalized, we have the following refund policy:
                    </p>
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-blue-600 flex items-center mb-2">
                            <span className="mr-2">📌</span> Eligibility for Refund
                        </h2>
                        <ul className="list-disc list-inside text-gray-700 ml-6">
                            <li>You are charged twice for the same service.</li>
                            <li>You experience a technical failure, and our support team is unable to resolve it within 3 business days.</li>
                            <li>The resume output is completely blank or unusable due to system error.</li>
                        </ul>
                    </div>
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-red-600 flex items-center mb-2">
                            <span className="mr-2">❌</span> Non-Refundable
                        </h2>
                        <ul className="list-disc list-inside text-gray-700 ml-6">
                            <li>Change of mind after purchase</li>
                            <li>Dissatisfaction based on design preference or subjective quality</li>
                            <li>Incorrect input data provided by the user (e.g., wrong role, resume file errors)</li>
                            <li>Completed and delivered services</li>
                        </ul>
                    </div>
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-blue-600 flex items-center mb-2">
                            <span className="mr-2">💬</span> Support
                        </h2>
                        <p className="text-gray-700">
                            If you believe you qualify for a refund, please contact us within <span className="font-semibold">7 days</span> of purchase at <a href="mailto:support@resumebot.co.in" className="text-blue-700 underline">support@resumebot.co.in</a> with your order ID and issue details.
                        </p>
                        <p className="text-gray-700 mt-2">
                            Our team will assess the situation and respond within <span className="font-semibold">2–3 business days</span>.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-green-600 flex items-center mb-2">
                            <span className="mr-2">✅</span> Resolution
                        </h2>
                        <ul className="list-disc list-inside text-gray-700 ml-6">
                            <li>A refund</li>
                            <li>Service credit</li>
                            <li>A one-time free resume re-generation</li>
                        </ul>
                    </div>
                    <p className="mt-8 text-center text-gray-600">
                        Thank you for choosing <span className="font-semibold text-blue-700">ResumeBot</span>.
                    </p>
                </section>
            </main>
            <FooterSection />
        </div>
    )
}