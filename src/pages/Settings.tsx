import { useState } from "react";

interface ProfileForm {
  name: string;
  email: string;
  timezone: string;
}

interface NotifForm {
  emailDigest: boolean;
  alertsEnabled: boolean;
  weeklyReport: boolean;
}

export default function Settings() {
  const [profile, setProfile] = useState<ProfileForm>({
    name: "Vedanshu Joshi",
    email: "vedanshu@example.com",
    timezone: "Asia/Kolkata",
  });
  const [notifs, setNotifs] = useState<NotifForm>({
    emailDigest: true,
    alertsEnabled: true,
    weeklyReport: false,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <Section title="Profile">
        <Field label="Display Name">
          <input
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="input"
          />
        </Field>
        <Field label="Email">
          <input
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            className="input"
          />
        </Field>
        <Field label="Timezone">
          <select
            value={profile.timezone}
            onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
            className="input"
          >
            <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">America/New_York (EST)</option>
          </select>
        </Field>
      </Section>

      <Section title="Notifications">
        <Toggle
          label="Daily email digest"
          description="Receive a summary of activity every morning"
          checked={notifs.emailDigest}
          onChange={(v) => setNotifs({ ...notifs, emailDigest: v })}
        />
        <Toggle
          label="Anomaly alerts"
          description="Get notified when metrics drop significantly"
          checked={notifs.alertsEnabled}
          onChange={(v) => setNotifs({ ...notifs, alertsEnabled: v })}
        />
        <Toggle
          label="Weekly report"
          description="Comprehensive report every Monday"
          checked={notifs.weeklyReport}
          onChange={(v) => setNotifs({ ...notifs, weeklyReport: v })}
        />
      </Section>

      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          className="px-5 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
        >
          Save changes
        </button>
        {saved && <span className="text-sm text-green-600 font-medium">Saved!</span>}
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
      <h2 className="text-sm font-semibold text-gray-700">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
      {children}
    </div>
  );
}

function Toggle({ label, description, checked, onChange }: {
  label: string; description: string; checked: boolean; onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-gray-700">{label}</p>
        <p className="text-xs text-gray-400 mt-0.5">{description}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-5 rounded-full transition-colors shrink-0 mt-0.5 ${
          checked ? "bg-primary-500" : "bg-gray-200"
        }`}
      >
        <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
          checked ? "translate-x-5" : "translate-x-0.5"
        }`} />
      </button>
    </div>
  );
}
