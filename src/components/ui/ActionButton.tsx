"use client";

import React from 'react';
import Script from 'next/script';

export function ActionButton() {
  return (
    <>
      {/* Real YourGPT Widget Integration - Lazily loaded to protect 3D Performance */}
      <Script 
        id="yourgpt-chatbot"
        src="https://widget.yourgpt.ai/script.js" 
        data-widget-id="e6d45824-ece7-487d-945e-cee4b8ec1a54" 
        strategy="lazyOnload"
      />
    </>
  );
}
