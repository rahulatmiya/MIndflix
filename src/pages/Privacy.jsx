import { useEffect } from 'react'

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="py-32 px-6 max-w-4xl mx-auto min-h-screen text-slate-300">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-white">Privacy Policy</h1>
      <div className="space-y-6 leading-relaxed">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-2xl font-bold text-white mt-10 mb-4">1. Information We Collect</h2>
        <p>We collect information you provide directly to us when you fill out a contact form, request customer support, or otherwise communicate with us. The types of information we may collect include your name, email address, company name, and any other information you choose to provide.</p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">2. Use of Information</h2>
        <p>We use the information we collect to provide, maintain, and improve our services, as well as to communicate with you about products, services, offers, and promotions. We also use the information to respond to your comments, questions, and customer service requests.</p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">3. Sharing of Information</h2>
        <p>We do not share your personal information with third parties except as described in this privacy policy, such as with vendors, consultants, and other service providers who need access to such information to carry out work on our behalf.</p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">4. Security</h2>
        <p>We take reasonable measures to help protect information about you from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction.</p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">5. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at support@mindflix.in.</p>
      </div>
    </div>
  )
}
