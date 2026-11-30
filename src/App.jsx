import { useState } from 'react';

// Base64-encoded JSON mapping lowercase giver emails to recipient details
const ENCODED_ASSIGNMENTS =
  'eyJmLnBlYXJsQHN1c3NleC5hYy51ayI6eyJuYW1lIjoiQW5kcmV3IExldnkiLCJlbWFpbCI6IkEuTGV2eUBzdXNzZXguYWMudWsifSwi' +
  'bGF1cmVuY2UucGVhcmxAc3Vzc2V4LmFjLnVrIjp7Im5hbWUiOiJBZG5hbiBDaW5hciIsImVtYWlsIjoiYWM5MjNAc3Vzc2V4LmFjLnVr' +
  'In0sInMuay53b29sbGVyQHN1c3NleC5hYy51ayI6eyJuYW1lIjoiTmljayBIYXkiLCJlbWFpbCI6Ik4uSGF5QHN1c3NleC5hYy51ayJ9' +
  'LCJjc3cyOEBzdXNzZXguYWMudWsiOnsibmFtZSI6Ik5hdGFsaWUgR29lbCIsImVtYWlsIjoiTi5Hb2VsQHN1c3NleC5hYy51ayJ9LCJh' +
  'YzkyM0BzdXNzZXguYWMudWsiOnsibmFtZSI6Ikpvc2VwaCBTdGFya2V5IiwiZW1haWwiOiJqZHM0MEBzdXNzZXguYWMudWsifSwibi5o' +
  'YXlAc3Vzc2V4LmFjLnVrIjp7Im5hbWUiOiJCaW5pYW0gVHNlZ2F5IEhhaWxlIiwiZW1haWwiOiJCLkhhaWxlQHN1c3NleC5hYy51ayJ9' +
  'LCJzdGVwaGVuLnJvYmluc29uQG5ocy5uZXQiOnsibmFtZSI6IkdyYWVtZSBCZW5zdGVhZC1IdW1lIiwiZW1haWwiOiJncmFlbWUuYmVu' +
  'c3RlYWQtaHVtZUBpY3IuYWMudWsifSwicy5kLnJvYmluc29uQHN1c3NleC5hYy51ayI6eyJuYW1lIjoiU2FyYWggV29vbGxlciIsImVt' +
  'YWlsIjoiUy5LLldvb2xsZXJAc3Vzc2V4LmFjLnVrIn0sImIuaGFpbGVAc3Vzc2V4LmFjLnVrIjp7Im5hbWUiOiJDYXRoeSBXb29sbGVy' +
  'IiwiZW1haWwiOiJjc3cyOEBzdXNzZXguYWMudWsifSwiamRzNDBAc3Vzc2V4LmFjLnVrIjp7Im5hbWUiOiJTdGVwaGVuIFJvYmluc29u' +
  'IChSb3lhbCBNYXJzZGVuKSIsImVtYWlsIjoic3RlcGhlbi5yb2JpbnNvbkBuaHMubmV0In0sImdyYWVtZS5iZW5zdGVhZC1odW1lQGlj' +
  'ci5hYy51ayI6eyJuYW1lIjoiU3RlcGhlbiBSb2JpbnNvbiAoU3Vzc2V4KSIsImVtYWlsIjoiUy5ELlJvYmluc29uQHN1c3NleC5hYy51' +
  'ayJ9LCJuLmdvZWxAc3Vzc2V4LmFjLnVrIjp7Im5hbWUiOiJGcmFuY2VzIFBlYXJsIiwiZW1haWwiOiJGLlBlYXJsQHN1c3NleC5hYy51' +
  'ayJ9LCJhLmxldnlAc3Vzc2V4LmFjLnVrIjp7Im5hbWUiOiJMYXVyZW5jZSBQZWFybCIsImVtYWlsIjoiTGF1cmVuY2UuUGVhcmxAc3Vz' +
  'c2V4LmFjLnVrIn19';

const RAW_ASSIGNMENTS = JSON.parse(atob(ENCODED_ASSIGNMENTS));

const ASSIGNMENTS = Object.fromEntries(
  Object.entries(RAW_ASSIGNMENTS).map(([email, recipient]) => [
    email.replace(/\s+/g, '').toLowerCase(),
    recipient,
  ])
);

function SnowflakeIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" />
      <path d="m9 4 3 3 3-3M9 20l3-3 3 3M4 9l3 3-3 3M20 9l-3 3 3 3" />
    </svg>
  );
}

function GiftIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
    </svg>
  );
}

export default function App() {
  const [emailInput, setEmailInput] = useState('');
  const [recipient, setRecipient] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = emailInput.replace(/\s+/g, '').toLowerCase();

    if (!cleaned) {
      setError('Please enter your email address.');
      setRecipient(null);
      return;
    }

    const match = ASSIGNMENTS[cleaned];
    if (match) {
      setRecipient(match);
      setError('');
    } else {
      setRecipient(null);
      setError(
        'Email not found. Check the spelling or try the other version of your address.'
      );
    }
  };

  const handleReset = () => {
    setEmailInput('');
    setRecipient(null);
    setError('');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-950 flex items-center justify-center p-4 text-slate-900">
      {/* Subtle decorative background snowflakes */}
      <SnowflakeIcon className="pointer-events-none absolute top-10 left-10 h-16 w-16 text-emerald-700/30" />
      <SnowflakeIcon className="pointer-events-none absolute top-24 right-14 h-10 w-10 text-amber-300/20" />
      <SnowflakeIcon className="pointer-events-none absolute bottom-14 left-1/4 h-12 w-12 text-emerald-700/25" />
      <SnowflakeIcon className="pointer-events-none absolute bottom-10 right-12 h-20 w-20 text-emerald-700/30" />

      <div className="relative w-full max-w-lg rounded-3xl bg-amber-50/95 backdrop-blur shadow-2xl border-2 border-amber-300/60 overflow-hidden">
        {/* Festive top ribbon bar */}
        <div className="h-3 bg-gradient-to-r from-red-700 via-amber-400 to-emerald-700" />

        <div className="p-8 sm:p-10">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="mx-auto mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-700 text-amber-100 shadow-md ring-4 ring-amber-200">
              <GiftIcon className="h-7 w-7" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-emerald-950">
              Secret Santa
            </h1>
          </div>

          {/* Rules banner */}
          <div className="mb-6 rounded-2xl bg-emerald-900/5 border border-emerald-800/15 px-4 py-3.5 text-center">
            <p className="text-base font-medium text-emerald-950">
              Rules of the game: less than £10, second hand or home made preferred.
            </p>
          </div>

          {!recipient ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-base font-medium text-slate-800 mb-2"
                >
                  Put in your email to see who you got (try both versions if it doesnt work)
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="e.g. F.Pearl@sussex.ac.uk"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full rounded-xl border-2 border-emerald-800/25 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-red-700 focus:outline-none focus:ring-4 focus:ring-red-700/15"
                />
              </div>

              {error && (
                <p className="text-sm font-medium text-red-800 bg-red-100/80 border border-red-300 rounded-xl px-4 py-3">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-red-700 px-5 py-3 text-base font-semibold text-white shadow-md hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-700/30 transition-colors cursor-pointer"
              >
                Unwrap Your Recipient
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="rounded-2xl bg-gradient-to-br from-red-50 via-amber-50 to-emerald-50 border-2 border-amber-400/80 p-6 text-center shadow-inner">
                <p className="text-sm font-semibold uppercase tracking-widest text-red-800">
                  You are Secret Santa for
                </p>
                <p className="text-3xl font-bold text-emerald-950 mt-2">
                  {recipient.name}
                </p>
                <p className="text-base text-slate-600 mt-1">
                  {recipient.email}
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="w-full rounded-xl border-2 border-emerald-800/25 bg-white px-4 py-2.5 text-base font-medium text-emerald-950 hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-emerald-700/20 transition-colors cursor-pointer"
              >
                Hide &amp; Clear Screen
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}