import { useState } from 'react';

// Base64-encoded JSON mapping lowercase giver emails to recipient details
// Decode with atob() if you ever need to inspect the raw mapping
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

const ASSIGNMENTS = JSON.parse(atob(ENCODED_ASSIGNMENTS));

export default function App() {
  const [emailInput, setEmailInput] = useState('');
  const [recipient, setRecipient] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = emailInput.trim().toLowerCase();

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
      setError('Email not found in the Secret Santa list. Please check spelling or use the address on the invite.');
    }
  };

  const handleReset = () => {
    setEmailInput('');
    setRecipient(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 text-slate-900">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Lab Secret Santa
          </h1>
          <p className="text-base text-slate-600 mt-1">
            Rules of the game: less than £10, second hand or home made preferred.
          </p>
          <p className="text-base text-slate-600 mt-1">
              Put in your email to see who you got (try both versions if it doesnt work)
          </p>
        </div>

        {!recipient ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Your Email Address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="e.g. F.Pearl@sussex.ac.uk"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>

            {error && (
              <p className="text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-emerald-700 px-4 py-2.5 text-base font-medium text-white hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 transition-colors cursor-pointer"
            >
              Reveal Recipient
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-emerald-800">
                You are Secret Santa for
              </p>
              <p className="text-2xl font-semibold text-slate-900 mt-2">
                {recipient.name}
              </p>
              <p className="text-base text-slate-600 mt-1">
                {recipient.email}
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 transition-colors cursor-pointer"
            >
              Clear Screen
            </button>
          </div>
        )}
      </div>
    </div>
  );
}