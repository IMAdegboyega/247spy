"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { ContactMessage } from "@/lib/types";

const Contact = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    api
      .listContacts()
      .then(({ contacts }) => setMessages(contacts))
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "Could not load messages")
      )
      .finally(() => setLoading(false));
  }, []);

  const toggle = (id: number) =>
    setExpandedId((prev) => (prev === id ? null : id));

  return (
    <div className="bg-gray-50 rounded-3xl p-6 min-h-full">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Contact</h1>
        <p className="text-gray-600 mb-6">Messages submitted via the contact form.</p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 text-sm rounded-lg px-4 py-3 mb-6">
            {error}
          </div>
        )}

        <div className="bg-white rounded-lg shadow overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-12 text-gray-500">No messages yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Subject
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Date
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                      Message
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {messages.map((msg) => (
                    <React.Fragment key={msg.id}>
                      <tr
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => toggle(msg.id)}
                      >
                        <td className="px-6 py-3 font-medium text-gray-900 whitespace-nowrap">
                          {msg.name}
                        </td>
                        <td className="px-6 py-3 text-sm text-gray-700 whitespace-nowrap">
                          {msg.email}
                        </td>
                        <td className="px-6 py-3 text-sm text-gray-700 max-w-[200px] truncate">
                          {msg.subject}
                        </td>
                        <td className="px-6 py-3 text-sm text-gray-500 whitespace-nowrap">
                          {new Date(msg.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-3 text-right">
                          <button
                            className="p-1 text-gray-400 hover:text-primary rounded"
                            aria-label={
                              expandedId === msg.id ? "Collapse" : "Expand"
                            }
                          >
                            {expandedId === msg.id ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </td>
                      </tr>
                      {expandedId === msg.id && (
                        <tr className="bg-gray-50">
                          <td colSpan={5} className="px-6 py-4">
                            <p className="text-sm text-gray-700 whitespace-pre-wrap">
                              {msg.message}
                            </p>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
