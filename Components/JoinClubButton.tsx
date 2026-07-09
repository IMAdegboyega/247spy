"use client";

import React, { useState } from "react";
import SubscribeModal from "./SubscribeModal";

/**
 * The Footer's "Join Now" button. Opens the shared SubscribeModal so readers
 * get the same signup experience they get from the blog page banner.
 */
const JoinClubButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="bg-primary hover:bg-secondary hover:text-primary text-white px-6 py-2 font-semibold w-fit transition-colors"
      >
        Join Now
      </button>
      <SubscribeModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default JoinClubButton;
