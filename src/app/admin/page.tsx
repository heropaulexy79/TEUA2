"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { signInWithEmailAndPassword, onAuthStateChanged, signOut, User } from "firebase/auth";
import { db, auth } from "@/lib/firebase";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface Application {
  id: string;
  parentName: string;
  childName: string;
  email: string;
  phone: string;
  age: string;
  goals: string;
  createdAt: string;
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchApplications();
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchApplications = async () => {
    try {
      const q = query(collection(db, "applications"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const apps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Application));
      setApplications(apps);
    } catch (error) {
      console.error("Error fetching applications:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.error("Login error:", error);
      alert("Invalid credentials");
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <Card className="w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 font-display text-center">TEUA Admin</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm text-foreground/80 mb-1 block">Email</label>
              <input 
                type="email" 
                required 
                className="w-full bg-background border border-white/10 rounded-md px-4 py-2"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm text-foreground/80 mb-1 block">Password</label>
              <input 
                type="password" 
                required 
                className="w-full bg-background border border-white/10 rounded-md px-4 py-2"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full mt-4">Login</Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-display font-bold text-accent">Applications</h1>
          <Button variant="outline" size="sm" onClick={handleLogout}>Logout</Button>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          {applications.length === 0 ? (
            <Card className="text-center py-12 text-foreground/50">
              No applications received yet.
            </Card>
          ) : (
            applications.map(app => (
              <Card key={app.id} className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3 space-y-2 border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-6">
                  <div><span className="text-sm text-foreground/50">Parent:</span> {app.parentName}</div>
                  <div><span className="text-sm text-foreground/50">Child:</span> {app.childName} (Age {app.age})</div>
                  <div><span className="text-sm text-foreground/50">Email:</span> {app.email}</div>
                  <div><span className="text-sm text-foreground/50">Phone:</span> {app.phone}</div>
                  <div className="text-xs text-foreground/40 mt-4">
                    Applied: {new Date(app.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="md:w-2/3">
                  <h4 className="text-sm text-foreground/50 mb-2">Goals & Expectations:</h4>
                  <p className="text-foreground/90 whitespace-pre-wrap">{app.goals}</p>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
