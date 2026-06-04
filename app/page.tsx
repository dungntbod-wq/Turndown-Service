"use client";

import { useState } from "react";
import Tesseract from "tesseract.js";

export default function Home() {
  const [loading, setLoading] = useState(false);

  const roomList = [
    "201","202","203",
    "301","302","303",
    "401","402","403",
    "501","502","503",
    "601","602","603",
    "701","702","703",
    "801","802","803",
    "901","902","903",
    "1001","1002",
    "1101","1102"
  ];

  const [rooms, setRooms] = useState(
    roomList.map((room) => ({
      room,
      quantity: 0,
    }))
  );

  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = e.target.files;

    if (!files?.length) return;

    setLoading(true);

    let allText = "";

    for (const file of Array.from(files)) {
      const result = await Tesseract.recognize(
        file,
        "eng"
      );

      allText += "\n" + result.data.text;
    }

    setRooms((prev) =>
      prev.map((room) => {
        const regex = new RegExp(
          `${room.room}\\D+(\\d+)`,
          "i"
        );

        const match = allText.match(regex);

        return match
          ? {
              ...room,
              quantity: Number(match[1]),
            }
          : room;
      })
    );

    setLoading(false);
  }

  function changeQty(
    roomNumber: string,
    delta: number
  ) {
    setRooms((prev) =>
      prev.map((room) =>
        room.room === roomNumber
          ? {
              ...room,
              quantity: Math.max(
                0,
                room.quantity + delta
              ),
            }
          : room
      )
    );
  }

  function setQty(
    roomNumber: string,
    value: string
  ) {
    setRooms((prev) =>
      prev.map((room) =>
        room.room === roomNumber
          ? {
              ...room,
              quantity:
                Number(value) || 0,
            }
          : room
      )
    );
  }

  const totalGuests = rooms.reduce(
    (sum, room) => sum + room.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#F5F1EA] p-4">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="bg-[#FFFDF9] border border-[#D8CFC2] rounded-3xl p-5 mb-4">

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-4xl text-[#3A2E25] font-serif">
                Turndown Service
              </h1>

              <p className="text-xs tracking-[0.35em] uppercase text-[#A08A6A] mt-2">
                JA COSMO HOTEL & SPA
              </p>

            </div>

            <div className="flex items-center gap-6">

              <div className="text-right">

                <div className="text-xs uppercase tracking-widest text-[#8B7D6B]">
                  Total Guests
                </div>

                <div className="text-5xl font-light text-[#6B4F3A]">
                  {totalGuests}
                </div>

              </div>

              <label className="cursor-pointer bg-[#3A2E25] hover:bg-[#2B211A] text-white px-5 py-3 rounded-2xl transition">

                Upload

                <input
                  type="file"
                  multiple
                  onChange={handleUpload}
                  className="hidden"
                />

              </label>

            </div>

          </div>

          {loading && (
            <div className="mt-4 bg-[#EFE7DC] text-[#6B4F3A] px-4 py-3 rounded-xl">
              Reading images...
            </div>
          )}

        </div>

        {/* ROOMS */}

        <div className="grid grid-cols-7 gap-3">

          {rooms.map((room) => (

            <div
              key={room.room}
              className="
                bg-[#FFFDF9]
                border
                border-[#D8CFC2]
                rounded-2xl
                p-3
              "
            >

              <div className="text-center">

                <div className="text-[10px] uppercase tracking-[0.25em] text-[#A08A6A]">
                  Room
                </div>

                <div className="text-2xl font-bold text-[#3A2E25]">
                  {room.room}
                </div>

              </div>

              <div className="my-3">

                <div
                  className={`
                    w-full
                    py-3
                    rounded-xl
                    text-center
                    font-black
                    text-5xl
                    leading-none
                    ${
                      room.quantity > 0
                        ? "bg-[#3A2E25] text-white"
                        : "bg-[#E8E0D5] text-[#3A2E25]"
                    }
                  `}
                >
                  {room.quantity}
                </div>

              </div>

              <div className="flex justify-center items-center gap-1">

                <button
                  onClick={() =>
                    changeQty(
                      room.room,
                      -1
                    )
                  }
                  className="
                    w-8
                    h-8
                    rounded-lg
                    bg-[#E8E0D5]
                    hover:bg-[#DCD2C4]
                    text-[#3A2E25]
                    font-bold
                  "
                >
                  −
                </button>

                <input
                  type="number"
                  value={room.quantity}
                  onChange={(e) =>
                    setQty(
                      room.room,
                      e.target.value
                    )
                  }
                  className="
                    w-14
                    text-center
                    border
                    border-[#D8CFC2]
                    rounded-lg
                    py-1
                    bg-white
                    text-[#3A2E25]
                    font-semibold
                  "
                />

                <button
                  onClick={() =>
                    changeQty(
                      room.room,
                      1
                    )
                  }
                  className="
                    w-8
                    h-8
                    rounded-lg
                    bg-[#6B4F3A]
                    hover:bg-[#5A4330]
                    text-white
                    font-bold
                  "
                >
                  +
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}