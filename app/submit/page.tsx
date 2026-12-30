
"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import CreateOrderForm from "@/components/dashboard/CreateOrderForm";

export default function SubmitPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen px-4 pb-16 pt-32 sm:px-6">
        <div className="mx-auto w-full max-w-5xl">

          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Submit Your Assignment
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Provide your assignment requirements and
              receive a quotation based on your academic
              level, deadline and work requirements.
            </p>
          </div>

          <CreateOrderForm />

        </div>
      </main>
    </ProtectedRoute>
  );
}
