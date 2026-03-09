import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const sections = [
  { title: "Information We Collect", content: "We collect information you provide directly, such as your name, email, profile details, portfolio content, and payment information. We also automatically collect usage data, device information, and cookies when you use our platform." },
  { title: "How We Use Your Information", content: "We use your information to provide and improve our services, process bookings, enable communication between creators and clients, personalize your experience, calculate rankings, and send relevant notifications." },
  { title: "Information Sharing", content: "We share your profile information publicly as part of the creator directory. We do not sell your personal data. We may share information with service providers who assist in operating our platform, and when required by law." },
  { title: "Data Security", content: "We implement industry-standard security measures to protect your data, including encryption, secure servers, and regular security audits. However, no method of transmission over the internet is 100% secure." },
  { title: "Your Rights", content: "You have the right to access, update, or delete your personal information. You can manage your privacy settings in your dashboard. You may also request data export or account deletion by contacting our support team." },
  { title: "Cookies", content: "We use cookies and similar technologies to enhance your browsing experience, analyze platform usage, and personalize content. You can manage cookie preferences through your browser settings." },
  { title: "Changes to This Policy", content: "We may update this privacy policy from time to time. We will notify you of significant changes via email or platform notification. Continued use of the platform after changes constitutes acceptance." },
];

const Privacy = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1">
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground">Last updated: March 1, 2026</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="bg-card rounded-3xl p-8 md:p-10 shadow-card mb-8">
            <p className="text-muted-foreground leading-relaxed">
              At Lumelink, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information when you use our platform.
            </p>
          </motion.div>

          <div className="space-y-6">
            {sections.map((section, i) => (
              <motion.div key={section.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}
                className="bg-card rounded-2xl p-6 md:p-8 shadow-card">
                <h2 className="font-heading text-lg font-bold mb-3">{i + 1}. {section.title}</h2>
                <p className="text-muted-foreground leading-relaxed text-sm">{section.content}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>Questions about our privacy practices? <a href="/contact" className="text-primary hover:underline">Contact us</a></p>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Privacy;
