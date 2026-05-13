import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { ShieldAlert, Loader2, Inbox, Mail, Lock } from "lucide-react";
import type { Session } from "@supabase/supabase-js";

interface ReportRow {
  id: string;
  equation: string;
  final_answer: string | null;
  page_path: string | null;
  note: string | null;
  user_agent: string | null;
  created_at: string;
}

const AdminReportsPage = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [reports, setReports] = useState<ReportRow[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMsg, setAuthMsg] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setIsAdmin(null);
      setReports(null);
      return;
    }
    setLoading(true);
    // Attempt to fetch reports — RLS lets only admins through.
    supabase
      .from("incorrect_answer_reports")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200)
      .then(({ data, error }) => {
        setLoading(false);
        if (error || !data) {
          setIsAdmin(false);
          return;
        }
        setIsAdmin(true);
        setReports(data as ReportRow[]);
      });
  }, [session]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMsg(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthMsg(error.message);
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setReports(null);
    setIsAdmin(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Admin · Incorrect Answer Reports</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="max-w-5xl mx-auto px-4 py-10">
        <header className="flex items-center gap-3 mb-8">
          <ShieldAlert className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-display font-semibold">Incorrect Answer Reports</h1>
          {session && (
            <button onClick={signOut} className="ml-auto text-xs text-muted-foreground hover:text-foreground">
              Sign out
            </button>
          )}
        </header>

        {!session && (
          <form onSubmit={signIn} className="card-elevated p-6 max-w-sm space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Lock className="h-4 w-4" /> Admin sign-in
            </div>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="email"
              required
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
            />
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="password"
              required
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
            />
            <button type="submit" className="px-3 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold w-full">
              Sign in
            </button>
            {authMsg && <p className="text-xs text-destructive">{authMsg}</p>}
            <p className="text-[10px] text-muted-foreground">
              Account must have the <code>admin</code> role granted in the database.
            </p>
          </form>
        )}

        {session && loading && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading reports…
          </div>
        )}

        {session && isAdmin === false && (
          <div className="card-elevated p-6 border-l-4 border-l-destructive">
            <p className="text-sm font-semibold">Not authorized</p>
            <p className="text-xs text-muted-foreground mt-1">
              Signed in as <Mail className="inline h-3 w-3" /> {session.user.email}, but this account does not have the
              admin role. Ask a project owner to grant it.
            </p>
          </div>
        )}

        {session && isAdmin && reports && (
          <>
            <p className="text-xs text-muted-foreground mb-4">
              Showing {reports.length} most recent reports.
            </p>
            {reports.length === 0 ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Inbox className="h-4 w-4" /> No reports yet.
              </div>
            ) : (
              <div className="space-y-3">
                {reports.map(r => (
                  <div key={r.id} className="card-elevated p-4 text-sm">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        {new Date(r.created_at).toLocaleString()}
                      </span>
                      {r.page_path && (
                        <a href={r.page_path} className="text-xs text-primary hover:underline">
                          {r.page_path}
                        </a>
                      )}
                    </div>
                    <div className="font-mono text-xs whitespace-pre-wrap break-words mb-1">
                      <span className="text-muted-foreground">eq:</span> {r.equation}
                    </div>
                    {r.final_answer && (
                      <div className="font-mono text-xs whitespace-pre-wrap break-words mb-1">
                        <span className="text-muted-foreground">ans:</span> {r.final_answer}
                      </div>
                    )}
                    {r.note && (
                      <div className="text-xs mt-2 p-2 rounded bg-muted">
                        <span className="text-muted-foreground">note:</span> {r.note}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminReportsPage;
