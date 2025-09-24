// src/components/HelpWidget.jsx
import React, { useState } from "react";
import { MessageSquare } from "lucide-react";

export default function HelpWidget() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed right-5 bottom-6 z-50 rounded-full p-4 shadow-2xl bg-black text-white"
        aria-label="help"
      >
        <MessageSquare className="w-5 h-5" />
      </button>

      {open && (
        <div className="fixed right-5 bottom-20 z-50 w-80 bg-white shadow-xl border rounded-md p-4">
          <div className="text-sm font-medium mb-2">Need help?</div>
          <div className="text-xs text-gray-600 mb-3">Chat with our client advisors or email us at <b>support@gcgeyewear.com</b></div>
          <button className="w-full py-2 bg-black text-white rounded">Start Chat</button>
        </div>
      )}
    </>
  );
}
