import { useState } from "react";

export default function VendorSignup() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    businessName: "",
    email: "",
    phone: "",
    address: "",
    type: "",
    license: "",
    gstin: "",
    pan: "",
    bank: "",
    description: "",
    services: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <section className="min-h-screen bg-[#0E0E10] text-[#F5F5F7] pt-24 pb-24 px-4">
      <div className="max-w-3xl mx-auto space-y-10">
        {/* ================= STEPPER ================= */}
        <div
          data-aos="fade-down"
          className="flex justify-between text-xs text-[#B5B5C0]"
        >
          {["Business", "Legal", "Profile"].map((t, i) => (
            <span
              key={i}
              className={`px-4 py-2 rounded-lg ${
                step === i + 1
                  ? "bg-gradient-to-r from-[#6D3AFF] to-[#EC4899] text-white"
                  : "bg-[#141417]"
              }`}
            >
              Step {i + 1}: {t}
            </span>
          ))}
        </div>

        {/* ================= STEP 1 ================= */}
        {step === 1 && (
          <div data-aos="fade-up" className="space-y-4">
            <h2 className="text-xl font-semibold">Basic Business Info</h2>

            <input
              name="businessName"
              placeholder="Business Name"
              className="auth-input"
              onChange={handleChange}
            />
            <input
              name="email"
              placeholder="Email"
              className="auth-input"
              onChange={handleChange}
            />
            <input
              name="phone"
              placeholder="Phone"
              className="auth-input"
              onChange={handleChange}
            />
            <input
              name="address"
              placeholder="Address"
              className="auth-input"
              onChange={handleChange}
            />
            <select name="type" className="auth-input" onChange={handleChange}>
              <option value="">Business Type</option>
              <option>Salon</option>
              <option>Spa</option>
              <option>Unisex</option>
            </select>

            <button onClick={() => setStep(2)} className="auth-btn w-full">
              Continue
            </button>
          </div>
        )}

        {/* ================= STEP 2 ================= */}
        {step === 2 && (
          <div data-aos="fade-up" className="space-y-4">
            <h2 className="text-xl font-semibold">Legal & Financial Details</h2>

            <input
              name="license"
              placeholder="License Number"
              className="auth-input"
              onChange={handleChange}
            />
            <input
              name="gstin"
              placeholder="GSTIN"
              className="auth-input"
              onChange={handleChange}
            />
            <input
              name="pan"
              placeholder="PAN / Aadhaar"
              className="auth-input"
              onChange={handleChange}
            />
            <input
              name="bank"
              placeholder="Bank Account Details"
              className="auth-input"
              onChange={handleChange}
            />

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="auth-btn w-1/2 bg-[#141417]"
              >
                Back
              </button>
              <button onClick={() => setStep(3)} className="auth-btn w-1/2">
                Continue
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3 ================= */}
        {step === 3 && (
          <div data-aos="fade-up" className="space-y-4">
            <h2 className="text-xl font-semibold">Profile Setup</h2>

            <label className="text-sm text-[#B5B5C0]">
              Upload Salon Images (min 5)
            </label>
            <input type="file" multiple className="auth-input" />

            <label className="text-sm text-[#B5B5C0]">Banner Image</label>
            <input type="file" className="auth-input" />

            <textarea
              name="description"
              placeholder="Salon Description"
              className="auth-input h-28"
              onChange={handleChange}
            />

            <textarea
              name="services"
              placeholder="Services (Haircut, Spa, Facial...)"
              className="auth-input h-24"
              onChange={handleChange}
            />

            <div className="flex gap-4">
              <button
                onClick={() => setStep(2)}
                className="auth-btn w-1/2 bg-[#141417]"
              >
                Back
              </button>
              <button className="auth-btn w-1/2">
                Submit for Verification
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
