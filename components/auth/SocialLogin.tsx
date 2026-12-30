
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { saveAuthSession } from "@/utils/authStorage";
import { googleLogin } from "@/services/auth";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: {
              credential: string;
            }) => void;
          }) => void;
          renderButton: (
            element: HTMLElement,
            options: Record<string, unknown>
          ) => void;
        };
      };
    };
  }
}

export default function SocialLogin() {
  const router = useRouter();
  const { setUser } = useAuth();

  const buttonRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const clientId =
      process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

    if (!clientId || !buttonRef.current) {
      setError("Google sign-in is not configured.");
      return;
    }

    let active = true;

    const initializeGoogle = () => {
      if (
        !active ||
        initialized.current ||
        !window.google ||
        !buttonRef.current
      ) {
        return;
      }

      initialized.current = true;

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response) => {
          if (!active) return;

          if (!response.credential) {
            setError("Google did not return a valid credential.");
            return;
          }

          setLoading(true);
          setError("");

          try {
            const authResponse = await googleLogin(
              response.credential
            );

            saveAuthSession(
              authResponse.accessToken,
              authResponse.refreshToken,
              authResponse.user
            );

            setUser(authResponse.user);

            if (authResponse.user.is_admin) {
              router.replace("/admin");
            } else {
              router.replace("/dashboard");
            }
          } catch (err: any) {
            console.error("Google login failed:", err);

            setError(
              err.response?.data?.error ||
              "Google sign-in failed. Please try again."
            );
          } finally {
            if (active) {
              setLoading(false);
            }
          }
        },
      });

      window.google.accounts.id.renderButton(
        buttonRef.current,
        {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          width: buttonRef.current.clientWidth || 400,
          logo_alignment: "left",
        }
      );
    };

    if (window.google) {
      initializeGoogle();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://accounts.google.com/gsi/client"]'
      );

      if (existingScript) {
        existingScript.addEventListener(
          "load",
          initializeGoogle
        );
      } else {
        const script = document.createElement("script");

        script.src =
          "https://accounts.google.com/gsi/client";

        script.async = true;
        script.defer = true;
        script.onload = initializeGoogle;
        script.onerror = () => {
          if (active) {
            setError(
              "Unable to load Google sign-in. Check your connection."
            );
          }
        };

        document.head.appendChild(script);
      }
    }

    return () => {
      active = false;
    };
  }, [router, setUser]);

  return (
    <div className="w-full space-y-2">
      <div
        ref={buttonRef}
        className={`flex min-h-[44px] w-full justify-center ${
          loading ? "pointer-events-none opacity-60" : ""
        }`}
      />

      {loading && (
        <p className="text-center text-sm text-slate-500">
          Signing in with Google...
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="text-center text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
