import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Booking() {
  const { state } = useLocation();
  const salon = state?.salon;
  const navigate = useNavigate();

  const isLoggedIn = Boolean(localStorage.getItem("loggedInUserId"));
  const [step, setStep] = useState(1);
  const [service, setService] = useState(null);
  const [staff, setStaff] = useState("Any");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [seat, setSeat] = useState(null);
  const [coupon, setCoupon] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login", {
        state: {
          redirectTo: location.pathname,
          bookingData: location.state,
        },
      });
    }
  }, [isLoggedIn, navigate, location]);

  if (!salon) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0E0E10] text-white">
        No booking data found
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#0E0E10] text-white pt-24 pb-28 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ================= LEFT: STEPS ================= */}
        <div className="lg:col-span-2 space-y-8">
          {/* Stepper */}
          <div
            data-aos="fade-down"
            className="flex justify-between text-xs text-[#B5B5C0]"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <span
                key={n}
                className={`px-3 py-1 rounded-lg ${
                  step === n
                    ? "bg-gradient-to-r from-[#6D3AFF] to-[#EC4899] text-white"
                    : "bg-[#141417]"
                }`}
              >
                Step {n}
              </span>
            ))}
          </div>

          {/* ================= STEP 1 ================= */}
          {step === 1 && (
            <div data-aos="fade-up">
              <h3 className="text-lg font-semibold mb-4">Select Service</h3>

              {salon.services.map((cat, i) => (
                <div key={i} className="mb-6">
                  <p className="text-sm mb-3">{cat.category}</p>

                  {cat.items.map((s, j) => (
                    <div
                      key={j}
                      onClick={() => setService(s)}
                      className={`p-4 mb-3 rounded-xl cursor-pointer border transition
                        ${
                          service?.name === s.name
                            ? "border-[#EC4899] bg-[#1B1B22]"
                            : "border-[#8B5CF6]/20 bg-[#141417]"
                        }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">{s.name}</p>
                          <p className="text-xs text-[#B5B5C0]">
                            ⏱ {s.duration}
                          </p>
                        </div>
                        <span className="text-[#EC4899] font-semibold">
                          ₹{s.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              <button
                disabled={!service}
                onClick={() => setStep(2)}
                className="auth-btn w-full"
              >
                Continue
              </button>
            </div>
          )}

          {/* ================= STEP 2 ================= */}
          {step === 2 && (
            <div data-aos="fade-up">
              <h3 className="text-lg font-semibold mb-4">Select Stylist</h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div
                  onClick={() => setStaff("Any")}
                  className={`p-4 rounded-xl cursor-pointer border
                    ${
                      staff === "Any"
                        ? "border-[#EC4899]"
                        : "border-[#8B5CF6]/20"
                    } bg-[#141417]`}
                >
                  Any Available Stylist
                </div>

                {salon.staff.map((s, i) => (
                  <div
                    key={i}
                    onClick={() => setStaff(s.name)}
                    className={`p-4 rounded-xl cursor-pointer border
                      ${
                        staff === s.name
                          ? "border-[#EC4899]"
                          : "border-[#8B5CF6]/20"
                      } bg-[#141417]`}
                  >
                    <p>{s.name}</p>
                    <p className="text-xs text-[#B5B5C0]">
                      ⭐ {s.rating} • {s.experience}
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setStep(3)}
                className="auth-btn w-full mt-6"
              >
                Continue
              </button>
            </div>
          )}

          {/* ================= STEP 3 ================= */}
          {step === 3 && (
            <div data-aos="fade-up">
              <h3 className="text-lg font-semibold mb-4">Select Date & Time</h3>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="auth-input mb-4"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {["10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM"].map(
                  (t, i) => (
                    <div
                      key={i}
                      onClick={() => setSlot(t)}
                      className={`p-3 text-center rounded-lg cursor-pointer border
                        ${
                          slot === t
                            ? "border-[#EC4899] bg-[#1B1B22]"
                            : "border-[#8B5CF6]/20 bg-[#141417]"
                        }`}
                    >
                      {t}
                    </div>
                  )
                )}
              </div>

              <button
                disabled={!date || !slot}
                onClick={() => setStep(4)}
                className="auth-btn w-full mt-6"
              >
                Continue
              </button>
            </div>
          )}

          {/* ================= STEP 4 ================= */}
          {step === 4 && (
            <div data-aos="fade-up">
              <h3 className="text-lg font-semibold mb-4">Select Seat</h3>

              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    onClick={() => setSeat(n)}
                    className={`h-14 flex items-center justify-center rounded-lg cursor-pointer border
                      ${
                        seat === n
                          ? "border-[#EC4899] bg-[#1B1B22]"
                          : "border-[#8B5CF6]/20 bg-[#141417]"
                      }`}
                  >
                    Seat {n}
                  </div>
                ))}
              </div>

              <button
                disabled={!seat}
                onClick={() => setStep(5)}
                className="auth-btn w-full mt-6"
              >
                Continue
              </button>
            </div>
          )}

          {/* ================= STEP 5 ================= */}
          {step === 5 && (
            <div data-aos="fade-up">
              <h3 className="text-lg font-semibold mb-4">Apply Coupon</h3>

              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Enter coupon code"
                className="auth-input"
              />

              <button
                onClick={() => setStep(6)}
                className="auth-btn w-full mt-6"
              >
                Continue
              </button>
            </div>
          )}

          {/* ================= STEP 6 ================= */}
          {step === 6 && (
            <div data-aos="fade-up">
              <h3 className="text-lg font-semibold mb-4">Special Notes</h3>

              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Any preference..."
                className="auth-input"
              />
            </div>
          )}
        </div>

        {/* ================= RIGHT: ORDER SUMMARY ================= */}
        <aside
          data-aos="fade-left"
          className="
            bg-[#141417]
            border border-[#8B5CF6]/20
            rounded-2xl
            p-6
            space-y-4
            lg:sticky lg:top-28
            h-fit
          "
        >
          <h3 className="font-semibold text-lg">Booking Summary</h3>

          <div className="text-sm text-[#B5B5C0] space-y-1">
            <p>{salon.name}</p>
            <p>{service?.name}</p>
            <p>
              {date} • {slot}
            </p>
            <p>Staff: {staff}</p>
            <p>Seat: {seat}</p>
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="flex justify-between">
              <span>Total</span>
              <span className="text-[#EC4899] font-semibold">
                ₹{service?.price || 0}
              </span>
            </div>
          </div>

          <button className="auth-btn w-full mt-4">Confirm Booking</button>
        </aside>
      </div>
    </section>
  );
}
