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
    roomList.map((room, index) => ({
      id: index + 1,
      room,
      quantity: 0,
    }))
  );

  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = e.target.files;

    if (!files || files.length === 0) return;

    setLoading(true);

    let allText = "";

    for (const file of Array.from(files)) {
      const result = await Tesseract.recognize(
        file,
        "eng"
      );

      allText += "\n" + result.data.text;
    }

    const updatedRooms = [...rooms];

    updatedRooms.forEach((room) => {
      const regex = new RegExp(
        `${room.room}\\D+(\\d+)`,
        "i"
      );

      const match = allText.match(regex);

      if (match) {
        room.quantity = Number(match[1]);
      }
    });

    setRooms(updatedRooms);

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#f3f4f6] p-2">

      <div className="max-w-sm mx-auto bg-white rounded-xl shadow-md p-3">

        <div className="flex items-center justify-between mb-2">

          <div>
            <h1 className="text-lg font-bold leading-none">
              Room Manager
            </h1>

            <p className="text-[11px] text-gray-500 mt-1">
              OCR Auto Update
            </p>
          </div>

          <label className="bg-black text-white text-xs px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-800 transition font-medium">
            Add

            <input
              type="file"
              multiple
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>

        {loading && (
          <div className="mb-2 bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-xs font-medium">
            Reading...
          </div>
        )}

        <div className="overflow-hidden rounded-lg border border-gray-200">

          <table className="w-full">

            <thead className="bg-black text-white">

              <tr>
                <th className="text-left px-3 py-2 text-xs font-semibold w-[45px]">
                  STT
                </th>

                <th className="text-left px-3 py-2 text-xs font-semibold">
                  Room
                </th>

                <th className="text-left px-3 py-2 text-xs font-semibold">
                  Qty
                </th>
              </tr>

            </thead>

            <tbody>

              {rooms.map((room, index) => (
                <tr
                  key={room.id}
                  className={`border-b border-gray-100 ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-gray-50"
                  }`}
                >
                  <td className="px-3 py-2 text-xs text-gray-600 font-medium">
                    {room.id}
                  </td>

                  <td className="px-3 py-2 text-sm font-bold text-black">
                    {room.room}
                  </td>

                  <td className="px-3 py-2">
                    <div className="inline-flex items-center justify-center min-w-[32px] h-[24px] rounded-md bg-black text-white text-xs font-bold px-2">
                      {room.quantity}
                    </div>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>
        </div>
      </div>
    </main>
  );
}