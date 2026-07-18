import { useEffect } from 'react'

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="py-32 px-6 max-w-4xl mx-auto min-h-screen text-slate-300">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-white">Terms and Conditions</h1>
      <div className="space-y-6 leading-relaxed">
        <p>Last updated: {new Date().toLocaleDateString()}</p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">1. Agreement to Terms</h2>
        <p>By accessing or using our website and services, you agree to be bound by these Terms and Conditions and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">2. Intellectual Property Rights</h2>
        <p>Unless otherwise stated, Mindflix Technologies and/or its licensors own the intellectual property rights for all material on the website. All intellectual property rights are reserved. You may access this from Mindflix for your own personal use subjected to restrictions set in these terms and conditions.</p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">3. Restrictions</h2>
        <p>You are specifically restricted from all of the following:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>publishing any website material in any other media;</li>
          <li>selling, sublicensing and/or otherwise commercializing any website material;</li>
          <li>using this website in any way that is or may be damaging to this website;</li>
          <li>using this website contrary to applicable laws and regulations.</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">4. Limitation of Liability</h2>
        <p>In no event shall Mindflix Technologies, nor any of its officers, directors, and employees, be held liable for anything arising out of or in any way connected with your use of this website.</p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">5. Governing Law</h2>
        <p>These terms and conditions are governed by and construed in accordance with the laws of Singapore and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
      </div>
    </div>
  )
}
