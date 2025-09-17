'use client';
import React from 'react';
import Link from 'next/link';

const Contact = () => {
  return (
    <main className="min-h-screen p-8 bg-white">
      <h1 className="text-3xl font-bold mb-4">Contact Page</h1>
      <p className="text-lg mb-4">Have a question, suggestion, or just want to say hello? We’d love to hear from you!
</p>
      <Link href="/" className="text-blue-500 hover:underline">Back to Home</Link>
    </main>
  );
};

export default Contact;
