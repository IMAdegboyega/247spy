"use client";

import React, { useState } from "react";
import SubscribeModal from "./SubscribeModal";

/**
 * The orange "Join Our Club" banner that overlaps the hero image on the blog
 * detail page. Clicking "Join Now" opens the shared SubscribeModal.
 */
const NewsletterJoin = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="absolute -bottom-12 right-8 lg:right-20 xl:right-40 w-80 bg-primary rounded-lg shadow-xl p-6 text-white z-10">
        <h3 className="text-2xl font-bold mb-4 uppercase">Join Our Club</h3>
        <p className="mb-6 text-white/90">
          Subscribe for the latest tech news and analysis delivered straight to
          your inbox.
        </p>
        <button
          onClick={() => setOpen(true)}
          className="w-full bg-[#2a2a2a] hover:bg-black text-white font-semibold py-3 rounded transition-colors"
        >
          Join Now
        </button>
      </div>

      <SubscribeModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default NewsletterJoin;
