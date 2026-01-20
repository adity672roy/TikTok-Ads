import { useEffect, useState } from "react";
import OAuthButton from "./components/OAuthButton";
import AdForm from "./components/AdForm";
import ErrorBanner from "./components/ErrorBanner";
import { exchangeCodeForToken } from "./api/oauth";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
 
    if (code) {
      exchangeCodeForToken(code)
        .then((res) => {
          localStorage.setItem("token", res.access_token);
          setToken(res.access_token);
          window.history.replaceState({}, "", "/");
        })
        .catch(setError);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center flex-col items-center p-4">
      <h1 className="text-3xl font-bold mb-6">TikTok Ads Creative Setup</h1>

      {error && <ErrorBanner message={error} />}

      {!token ? (
        <OAuthButton />
      ) : (
        <AdForm token={token} onError={setError} />
      )}
    </div>
  );
}
