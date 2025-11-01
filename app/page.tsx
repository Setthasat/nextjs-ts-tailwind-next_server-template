"use client";

import Link from "next/link";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMessage() {
      try {
        setLoading(true);
        const res = await axios.get<{ message: string }>("/api/message");
        await setMessage(res.data.message);
        setLoading(false);
      } catch (err: any) {
        console.error(err);
        setError("Failed to fetch message");
      }
    }

    fetchMessage();
  }, []);

  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <div>
        <h1 className="p-8 border-2 text-center rounded-xl shadow-2xl bg-white font-bold text-2xl whitespace-pre-wrap">
          {loading ? "Loading..." : error ? `Error: ${error}` : message}
        </h1>
        <div className="mt-12 flex justify-between items-center gap-8">
          <Link
            href="/home"
            className="p-8 w-full hover:bg-black hover:text-white duration-300 text-center border-2 rounded-xl shadow-2xl bg-white font-bold text-2xl"
          >
            HOME
          </Link>
          <Link
            href="/home"
            className="p-8 w-full hover:bg-black hover:text-white duration-300 text-center border-2 rounded-xl shadow-2xl bg-white font-bold text-2xl"
          >
            HOME
          </Link>
        </div>
      </div>
    </div>
  );
}
