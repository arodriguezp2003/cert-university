"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface User {
  id: number;
  name: string;
  email: string;
  walletAddress: string;
  credits: number;
  hasFreeTokensClaimed: boolean;
}

export default function IssueCertificatePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [issuing, setIssuing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    studentName: "",
    studentEmail: "",
    certificateName: "",
    expirationDate: "",
    metadataURI: "",
  });

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (!userStr) {
      router.push("/login");
      return;
    }

    try {
      const userData = JSON.parse(userStr);
      setUser(userData);
    } catch (err) {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (user.credits < 1) {
      setError("Insufficient credits. You need at least 1 CERTUNI token to issue a certificate.");
      return;
    }

    setIssuing(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/certificates/issue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          universityId: user.id,
          ...formData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to issue certificate");
      }

      // Update user credits
      const updatedUser = { ...user, credits: user.credits - 1 };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setSuccess(
        `Certificate issued successfully! Certificate ID: ${data.certId.slice(0, 10)}... | TX: ${data.txHash.slice(0, 10)}...`
      );

      // Reset form
      setFormData({
        studentName: "",
        studentEmail: "",
        certificateName: "",
        expirationDate: "",
        metadataURI: "",
      });

      // Redirect to certificates list after 3 seconds
      setTimeout(() => {
        router.push("/dashboard/certificates");
      }, 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIssuing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard">
              <h1 className="text-2xl font-bold text-primary-600">🎓 Certunivertity</h1>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Credits: <span className="font-bold text-primary-600">{user.credits}</span>
              </span>
              <Link href="/dashboard" className="text-gray-700 hover:text-primary-600 font-medium">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/dashboard" className="text-primary-600 hover:text-primary-700 mb-4 inline-block">
            ← Back to Dashboard
          </Link>
          <h2 className="text-3xl font-bold text-gray-900">Issue New Certificate</h2>
          <p className="text-gray-600 mt-2">Create a blockchain-verified certificate for a student</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
            ✅ {success}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 mb-2">
                Student Full Name *
              </label>
              <input
                id="studentName"
                type="text"
                required
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="e.g., John Michael Smith"
              />
              <p className="mt-1 text-xs text-gray-500">
                This will be hashed for privacy on blockchain
              </p>
            </div>

            <div>
              <label htmlFor="studentEmail" className="block text-sm font-medium text-gray-700 mb-2">
                Student Email *
              </label>
              <input
                id="studentEmail"
                type="email"
                required
                value={formData.studentEmail}
                onChange={(e) => setFormData({ ...formData, studentEmail: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="student@email.com"
              />
              <p className="mt-1 text-xs text-gray-500">
                This will be hashed for privacy on blockchain
              </p>
            </div>

            <div>
              <label htmlFor="certificateName" className="block text-sm font-medium text-gray-700 mb-2">
                Certificate/Degree Name *
              </label>
              <input
                id="certificateName"
                type="text"
                required
                value={formData.certificateName}
                onChange={(e) => setFormData({ ...formData, certificateName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="e.g., Bachelor of Science in Computer Science"
              />
            </div>

            <div>
              <label htmlFor="expirationDate" className="block text-sm font-medium text-gray-700 mb-2">
                Expiration Date (Optional)
              </label>
              <input
                id="expirationDate"
                type="date"
                value={formData.expirationDate}
                onChange={(e) => setFormData({ ...formData, expirationDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <p className="mt-1 text-xs text-gray-500">
                Leave empty if certificate never expires
              </p>
            </div>

            <div>
              <label htmlFor="metadataURI" className="block text-sm font-medium text-gray-700 mb-2">
                Metadata URI (Optional)
              </label>
              <input
                id="metadataURI"
                type="url"
                value={formData.metadataURI}
                onChange={(e) => setFormData({ ...formData, metadataURI: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="https://... or ipfs://..."
              />
              <p className="mt-1 text-xs text-gray-500">
                Link to additional certificate data (JSON, PDF, etc.)
              </p>
            </div>

            <div className="border-t pt-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-blue-900 mb-2">📋 Summary:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Cost: <strong>1 CERTUNI token</strong></li>
                  <li>• Your balance after: <strong>{user.credits - 1} credits</strong></li>
                  <li>• Network: <strong>Sepolia Testnet</strong></li>
                  <li>• You will NOT pay gas fees (gasless transaction)</li>
                </ul>
              </div>

              <button
                type="submit"
                disabled={issuing || user.credits < 1}
                className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {issuing ? "Issuing Certificate..." : `Issue Certificate (1 Credit)`}
              </button>

              {user.credits < 1 && (
                <p className="text-center text-red-600 text-sm mt-2">
                  Insufficient credits. Please claim free credits or purchase more.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
