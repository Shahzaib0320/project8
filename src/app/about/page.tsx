'use client';
import React from 'react';
import Link from 'next/link';

const About = () => {
  return (
    <main className="min-h-screen p-8 bg-white">
      <h1 className="text-3xl font-bold mb-4">About Page</h1>
      <p className="text-lg mb-4">We are a passionate team dedicated to delivering quality services and reliable information.
Our goal is to understand your needs and provide solutions that make a real difference.
Whether you're here to explore, learn, or connect — we’re glad you’re with us.
With a focus on trust, quality, and a better experience, we strive to exceed your expectations every step of the way..</p>
      <Link href="/" className="text-blue-500 hover:underline">Back to Home</Link>
    </main>
  );
};

export default About;
