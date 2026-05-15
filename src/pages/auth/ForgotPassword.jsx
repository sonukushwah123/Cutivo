import { useForm } from "react-hook-form";

export default function ForgotPassword() {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log("RECOVERY:", data);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0E0E10]">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-[#141417]/80 border border-[#8B5CF6]/30
                   rounded-2xl p-8"
      >
        <h2 className="text-xl font-bold text-white mb-6 text-center">
          Reset Password
        </h2>

        <input
          {...register("emailOrPhone")}
          placeholder="Email or Mobile"
          className="auth-input"
        />

        <button className="auth-btn mt-6">
          Send Recovery Link
        </button>
      </form>
    </section>
  );
}
