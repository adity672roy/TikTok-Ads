export default function OAuthButton() {
  const connect = () => {
    // const params = new URLSearchParams({
    //   app_id: "YOUR_APP_ID",
    //   redirect_uri: "http://localhost:5173/oauth/callback",
    //   state: Math.random().toString(36).slice(2),
    //   scope: "ads_management",
    // });

    const fakeToken = "fake_token_" + Date.now();
    localStorage.setItem("token", fakeToken);

    window.location.href = "/fake-tiktok-auth";
  };

  return (
    <button
      onClick={connect}
      className="cursor-pointer px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
    >
      Connect TikTok Ads Account
    </button>
  );
}
