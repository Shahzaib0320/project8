'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Home = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Welcome to My Website</h1>
      <div><h4>Welcome to the official website of Shahzaib Hassan.

Here, you'll find a collection of my work, ideas, and services — all driven by passion, creativity, and a commitment to excellence. Whether you're here to learn more about what I do, explore my latest projects, or get in touch, I’m glad you stopped by.

Take a look around, and don’t hesitate to reach out if something catches your eye.
Let’s connect, collaborate, and create something meaningful together.</h4></div>
      <Image
        src="/gig.jpg"
        alt="Hero Image"
        width={600}
        height={400}
        className="rounded-lg shadow-lg mb-6"
      />
      <nav className="space-x-4">
        <Link href="/about" className="text-blue-500 hover:underline">About</Link>
        <Link href="/contact" className="text-blue-500 hover:underline">Contact</Link>
      </nav>
    </main>
  );
};

export default Home;
